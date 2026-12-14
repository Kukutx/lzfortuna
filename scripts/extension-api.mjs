import fs from "node:fs";
import path from "node:path";
import ts from "typescript";
import points from "../src/core/extension-points.json" with { type: "json" };
import { isEntry } from "./entry.mjs";

/** The file's text, or null when it does not exist (one read, no separate existence check). */
function readIfPresent(file) {
  try {
    return fs.readFileSync(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

/**
 * The public extension API as a reviewable record: every export of every
 * module in src/extension, as its declaration reads, with inline object types
 * spelled out two levels deep. The record changes when the surface an
 * extension sees changes, much like a declaration file would.
 *
 *   node scripts/extension-api.mjs           compare with qa/extension-api.json
 *   node scripts/extension-api.mjs --write   record the current surface
 *
 * Writing refuses to drop an export that the deprecation register in
 * src/core/extension-points.json does not schedule for removal by the current
 * API version (docs/EXTENSION-API.md).
 */
export const RECORD = "qa/extension-api.json";
const PUBLIC_DIRECTORY = "src/extension";
const DEPTH = 2;
const flags =
  ts.TypeFormatFlags.UseSingleQuotesForStringLiteralType |
  ts.TypeFormatFlags.NoTruncation;

export function publicModules(root) {
  return fs
    .readdirSync(path.join(root, PUBLIC_DIRECTORY))
    .filter((name) => /\.tsx?$/.test(name) && !name.endsWith(".d.ts"))
    .sort()
    .map((name) => `${PUBLIC_DIRECTORY}/${name}`);
}

function createProgram(root, files) {
  const configPath = path.join(root, "tsconfig.json");
  const config = ts.readConfigFile(configPath, ts.sys.readFile);
  if (config.error)
    throw new Error(ts.flattenDiagnosticMessageText(config.error.messageText, "\n"));
  const { options } = ts.parseJsonConfigFileContent(config.config, ts.sys, root);
  return ts.createProgram({
    rootNames: files.map((file) => path.join(root, file)),
    options: { ...options, noEmit: true, incremental: false },
  });
}

const clean = (text) => text.replace(/\s+/g, " ").replace(/;\s*}/g, " }").trim();

/** A type as written in its declaration, with inline object types spelled
 * out to DEPTH levels and only their keys below that. */
function printTypeNode(node, depth) {
  if (!node) return "unknown";
  if (ts.isParenthesizedTypeNode(node))
    return `(${printTypeNode(node.type, depth)})`;
  if (ts.isUnionTypeNode(node) || ts.isIntersectionTypeNode(node))
    return node.types
      .map((member) => printTypeNode(member, depth))
      .join(ts.isUnionTypeNode(node) ? " | " : " & ");
  if (ts.isArrayTypeNode(node))
    return `${printTypeNode(node.elementType, depth)}[]`;
  if (ts.isTypeOperatorNode(node))
    return `${ts.tokenToString(node.operator)} ${printTypeNode(node.type, depth)}`;
  if (ts.isTypeReferenceNode(node) && node.typeArguments?.length)
    return `${clean(node.typeName.getText())}<${node.typeArguments.map((argument) => printTypeNode(argument, depth)).join(", ")}>`;
  if (ts.isTypeLiteralNode(node)) {
    if (depth >= DEPTH)
      return `{ ${node.members.map((member) => `${member.name ? clean(member.name.getText()) : "[…]"}${member.questionToken ? "?" : ""}`).join(", ")} }`;
    return `{ ${node.members.map((member) => printMember(member, depth + 1)).join("; ")} }`;
  }
  if (ts.isFunctionTypeNode(node))
    return `(${node.parameters.map((parameter) => printParameter(parameter, depth + 1)).join(", ")}) => ${printTypeNode(node.type, depth + 1)}`;
  return clean(node.getText());
}

// The checker of the record being made, for types a declaration leaves out.
let inferring;
const inferred = (node) =>
  clean(
    inferring.typeToString(
      inferring.getTypeAtLocation(node),
      undefined,
      flags,
    ),
  );

function printParameter(parameter, depth) {
  const optional = parameter.questionToken || parameter.initializer ? "?" : "";
  return `${parameter.dotDotDotToken ? "..." : ""}${clean(parameter.name.getText())}${optional}: ${parameter.type ? printTypeNode(parameter.type, depth) : inferred(parameter)}`;
}

function printMember(member, depth) {
  const readonly = member.modifiers?.some(
    (modifier) => modifier.kind === ts.SyntaxKind.ReadonlyKeyword,
  )
    ? "readonly "
    : "";
  const optional = member.questionToken ? "?" : "";
  if (ts.isIndexSignatureDeclaration(member))
    return `${readonly}[${member.parameters.map((parameter) => printParameter(parameter, depth)).join(", ")}]: ${printTypeNode(member.type, depth)}`;
  if (ts.isMethodSignature(member) || ts.isCallSignatureDeclaration(member))
    return `${member.name ? clean(member.name.getText()) : ""}${optional}(${member.parameters.map((parameter) => printParameter(parameter, depth)).join(", ")}): ${printTypeNode(member.type, depth)}`;
  return `${readonly}${clean(member.name.getText())}${optional}: ${printTypeNode(member.type, depth)}`;
}

function typeParameters(declaration) {
  const parameters = declaration.typeParameters ?? [];
  return parameters.length
    ? `<${parameters.map((parameter) => clean(parameter.getText())).join(", ")}>`
    : "";
}

function describeDeclaration(checker, symbol) {
  inferring = checker;
  const parts = [];
  for (const declaration of symbol.declarations ?? []) {
    if (ts.isTypeAliasDeclaration(declaration))
      parts.push(
        `type${typeParameters(declaration)} ${printTypeNode(declaration.type, 0)}`,
      );
    else if (ts.isInterfaceDeclaration(declaration))
      parts.push(
        `interface${typeParameters(declaration)} { ${declaration.members.map((member) => printMember(member, 1)).join("; ")} }`,
      );
    else if (ts.isFunctionDeclaration(declaration)) {
      const returns = declaration.type
        ? printTypeNode(declaration.type, 1)
        : clean(
            checker.typeToString(
              checker.getReturnTypeOfSignature(
                checker.getSignatureFromDeclaration(declaration),
              ),
              undefined,
              flags,
            ),
          );
      parts.push(
        `function${typeParameters(declaration)}(${declaration.parameters.map((parameter) => printParameter(parameter, 1)).join(", ")}): ${returns}`,
      );
    } else if (ts.isVariableDeclaration(declaration))
      parts.push(
        `const ${declaration.type ? printTypeNode(declaration.type, 1) : inferred(declaration)}`,
      );
  }
  return parts.join(" & ");
}

/** The current public surface, keyed by module and export name. */
export function extensionSurface(root) {
  const files = publicModules(root);
  const program = createProgram(root, files);
  const checker = program.getTypeChecker();
  const modules = {};
  for (const file of files) {
    const source = program.getSourceFile(path.join(root, file));
    const moduleSymbol = source && checker.getSymbolAtLocation(source);
    if (!moduleSymbol) throw new Error(`${file}: not a module`);
    const exports = {};
    for (const exported of checker.getExportsOfModule(moduleSymbol)) {
      const symbol =
        exported.flags & ts.SymbolFlags.Alias
          ? checker.getAliasedSymbol(exported)
          : exported;
      const description = describeDeclaration(checker, symbol);
      const deprecated = ts
        .getJSDocTags(symbol.declarations?.[0] ?? source)
        .some((tag) => tag.tagName.text === "deprecated");
      exports[exported.name] = `${deprecated ? "@deprecated " : ""}${description}`;
    }
    modules[file] = Object.fromEntries(
      Object.entries(exports).sort(([a], [b]) => a.localeCompare(b)),
    );
  }
  return { apiVersion: points.api.version, modules };
}

/** Exports in `before` that `after` no longer has, as module#Name. */
export function removedExports(before, after) {
  return Object.entries(before.modules).flatMap(([file, exports]) =>
    Object.keys(exports)
      .filter((name) => !(name in (after.modules[file] ?? {})))
      .map((name) => `${file}#${name}`),
  );
}

/** Additions and changes between two records, for a readable failure. */
export function surfaceDifferences(before, after) {
  const lines = [];
  if (before.apiVersion !== after.apiVersion)
    lines.push(`apiVersion: ${before.apiVersion} -> ${after.apiVersion}`);
  const files = new Set([
    ...Object.keys(before.modules),
    ...Object.keys(after.modules),
  ]);
  for (const file of [...files].sort()) {
    const was = before.modules[file] ?? {};
    const now = after.modules[file] ?? {};
    for (const name of new Set([...Object.keys(was), ...Object.keys(now)])) {
      if (!(name in now)) lines.push(`- ${file}#${name}`);
      else if (!(name in was)) lines.push(`+ ${file}#${name}`);
      else if (was[name] !== now[name]) lines.push(`~ ${file}#${name}`);
    }
  }
  return lines;
}

/** Removals the deprecation register allows: deprecated as exports and due
 * for removal by the current API version. */
export function unscheduledRemovals(removed, api = points.api) {
  return removed.filter(
    (name) =>
      !api.deprecations.some(
        (entry) =>
          entry.kind === "export" &&
          entry.name === name &&
          entry.removedIn <= api.version,
      ),
  );
}

if (isEntry(import.meta)) {
  const root = path.resolve(import.meta.dirname, "..");
  const current = extensionSurface(root);
  const recordPath = path.join(root, RECORD);
  const recordSource = readIfPresent(recordPath);
  const recorded = recordSource
    ? JSON.parse(recordSource)
    : { apiVersion: current.apiVersion, modules: {} };
  const differences = surfaceDifferences(recorded, current);
  if (process.argv.includes("--write")) {
    const early = unscheduledRemovals(removedExports(recorded, current));
    if (early.length) {
      console.error(
        `These exports would disappear without being deprecated and scheduled for removal by extension API ${current.apiVersion}:\n  ${early.join("\n  ")}\nKeep them, or deprecate them first (docs/EXTENSION-API.md).`,
      );
      process.exit(1);
    }
    fs.writeFileSync(recordPath, `${JSON.stringify(current, null, 2)}\n`);
    console.log(
      differences.length
        ? `Recorded the extension API:\n  ${differences.join("\n  ")}`
        : "The extension API record is current.",
    );
  } else if (differences.length) {
    console.error(
      `The public extension API differs from ${RECORD}:\n  ${differences.join("\n  ")}\nCheck the change against docs/EXTENSION-API.md, then run npm run api:record.`,
    );
    process.exit(1);
  } else console.log("The public extension API matches its record.");
}

import fs from "node:fs/promises";
import path from "node:path";
import ts from "typescript";
import { isEntry } from "./entry.mjs";

/**
 * A template family is a `src/templates/_<family>/` directory that holds code
 * several styles of one design share. Only the family's own templates, named
 * `<family>` or `<family>-<style>`, may import it, so a family cannot become a
 * shared library for unrelated designs. A family imports neither a concrete
 * template nor another family.
 */
function familyMember(own, other) {
  if (own?.[1] !== "templates" || other[1] !== "templates") return false;
  if (!other[2].startsWith("_") || own[2].startsWith("_")) return false;
  const family = other[2].slice(1);
  return own[2] === family || own[2].startsWith(`${family}-`);
}

/** Resolve aliases and relative imports alike; comments cannot satisfy the check. */
export function extensionImportViolations(filename, source) {
  filename = filename.replaceAll("\\", "/");
  const tree = ts.createSourceFile(
    filename,
    source,
    ts.ScriptTarget.Latest,
    true,
    filename.endsWith("x") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const errors = [];
  const own = filename.match(/^src\/(templates|plugins)\/([^/]+)\//);
  const shared =
    /^src\/(?:components|hooks|lib|config|blog|content|core|extension)\//.test(
      filename,
    );
  function check(specifier) {
    const target = specifier.startsWith("@/")
      ? `src/${specifier.slice(2)}`
      : specifier.startsWith(".")
        ? path.posix.normalize(
            path.posix.join(path.posix.dirname(filename), specifier),
          )
        : null;
    if (!target) return;
    const other = target.match(/^src\/(templates|plugins)\/([^/]+)(?:\/|$)/);
    if (
      (own &&
        other &&
        (own[1] !== other[1] || own[2] !== other[2]) &&
        !familyMember(own, other)) ||
      (shared && other) ||
      (own?.[1] === "plugins" &&
        /^src\/(?:site|config|content|blog)(?:\/|$)/.test(target))
    ) {
      errors.push(`${filename}: forbidden dependency ${specifier} (${target})`);
    } else if (own && /^src\/core(?:\/|$)/.test(target)) {
      // The core is internal; its public part is src/extension.
      errors.push(
        `${filename}: ${specifier} is internal to the core; import contract types from @/extension and services from @/extension/<module> (docs/EXTENSION-API.md)`,
      );
    }
  }
  function visit(node) {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    )
      check(node.moduleSpecifier.text);
    if (
      ts.isCallExpression(node) &&
      (node.expression.kind === ts.SyntaxKind.ImportKeyword ||
        (ts.isIdentifier(node.expression) &&
          node.expression.text === "require")) &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    )
      check(node.arguments[0].text);
    ts.forEachChild(node, visit);
  }
  visit(tree);
  return errors;
}

export async function checkExtensionBoundaries(root) {
  const entries = await fs.readdir(path.join(root, "src"), {
    withFileTypes: true,
    recursive: true,
  });
  const errors = [];
  for (const entry of entries) {
    if (
      !entry.isFile() ||
      !/\.(?:[jt]sx?|mjs|cjs)$/.test(entry.name) ||
      entry.name.includes(".generated.")
    )
      continue;
    const filename = path.join(entry.parentPath, entry.name);
    errors.push(
      ...extensionImportViolations(
        path.relative(root, filename),
        await fs.readFile(filename, "utf8"),
      ),
    );
  }
  if (errors.length) throw new Error(errors.join("\n"));
}

if (isEntry(import.meta)) {
  await checkExtensionBoundaries(path.resolve(import.meta.dirname, ".."));
  console.log("Template/plugin dependency boundaries passed.");
}

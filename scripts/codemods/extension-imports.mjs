#!/usr/bin/env node
// Moves imports of the extension contract to the public extension API
// (docs/EXTENSION-API.md), in this repository or in a site repository with
// its own templates and plugins:
//
//   node scripts/codemods/extension-imports.mjs [--dry-run]
//
// The consent, analytics and floating-surface services moved from src/core/
// to src/extension/, so every reference to them is rewritten. Templates and
// plugins also take their contract types from @/extension instead of
// @/core/contracts, which they may no longer import. Running it again changes
// nothing. A file that must keep the old paths (this codemod's test) says
// "extension-imports: keep" and is left as it is.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";

/** The file's text, or null when it does not exist (one read, no separate existence check). */
function readIfPresent(file) {
  try {
    return fs.readFileSync(file, "utf8");
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

const SERVICES = "consent|analytics|floating-surfaces";

/** Rewrites that apply to every file. */
export const REWRITES = [
  [new RegExp(`@/core/(${SERVICES})\\b`, "g"), "@/extension/$1"],
  [new RegExp(`\\bsrc/core/(${SERVICES})\\.ts\\b`, "g"), "src/extension/$1.ts"],
];

/** Files whose imports of the core must go through @/extension. */
export const EXTENSION_FILE = /^src\/(?:templates|plugins)\//;

const CONTRACTS = /(["'])@\/core\/contracts\1/g;

export function rewrite(source, file = "") {
  let next = source;
  for (const [pattern, replacement] of REWRITES)
    next = next.replace(pattern, replacement);
  if (EXTENSION_FILE.test(file))
    next = next.replace(CONTRACTS, "$1@/extension$1");
  return next;
}

const TEXT = /\.(?:[cm]?[jt]sx?|json|md)$/;
const SKIP =
  /^(?:CHANGELOG\.md|package-lock\.json|qa\/baselines\/|public\/|content\/|scripts\/codemods\/)/;

function git(root, args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" });
}

export function moveExtensionImports(root, { dryRun = false } = {}) {
  const changed = [];
  const files = git(root, ["ls-files", "-z"]).split("\0").filter(Boolean);
  for (const file of files) {
    if (!TEXT.test(file) || SKIP.test(file)) continue;
    const absolute = path.join(root, file);
    const source = readIfPresent(absolute);
    if (source === null) continue;
    if (source.includes("extension-imports: keep")) continue;
    const next = rewrite(source, file);
    if (next === source) continue;
    if (!dryRun) fs.writeFileSync(absolute, next);
    changed.push(file);
  }
  return changed;
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  const dryRun = process.argv.includes("--dry-run");
  const root = git(process.cwd(), ["rev-parse", "--show-toplevel"]).trim();
  const changed = moveExtensionImports(root, { dryRun });
  for (const file of changed) console.log(`rewrite ${file}`);
  console.log(
    changed.length
      ? `${dryRun ? "Would change" : "Changed"} ${changed.length} files.${dryRun ? "" : " Run npm run lint, then review the diff."}`
      : "Nothing to move.",
  );
}

#!/usr/bin/env node
// Renames the "portfolio" names of the profile, its schema and its module to
// neutral site names, in this repository or in a site repository with its own
// templates and plugins:
//
//   node scripts/codemods/site-names.mjs [--dry-run]
//
// It moves the files with git (history follows them), rewrites references in
// tracked text files, and prints what it changed. Published URLs
// (/portfolio/...) and author media (content/assets/portfolio/) keep their
// names, so links and caches stay valid. Running it again changes nothing.
// A file that must keep naming the old files (a migration, its test, the
// upgrade notes) says "site-names: keep" and is left as it is.
// After it, run npm run plugins:generate and npm run content:build.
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

/** Files and folders that move, in order. */
export const MOVES = [
  ["portfolio.json", "site.json"],
  ["portfolio.schema.json", "site.schema.json"],
  ["governance/demo-portfolio.json", "governance/demo-site.json"],
  ["src/portfolio", "src/site"],
  ["src/site/portfolio-validator.cjs", "src/site/profile-validator.cjs"],
  ["src/site/portfolio-validator.d.cts", "src/site/profile-validator.d.cts"],
  ["scripts/portfolio-check.mjs", "scripts/site-check.mjs"],
  [
    "scripts/generate-portfolio-contract.mjs",
    "scripts/generate-profile-contract.mjs",
  ],
  ["src/components/portfolio-icons.tsx", "src/components/site-icons.tsx"],
  [".claude/skills/portfolio-content", ".claude/skills/site-content"],
];

/** Text rewrites, in order: paths first, then type and function names. */
export const REWRITES = [
  [/\bdemo-portfolio\.json\b/g, "demo-site.json"],
  [/\bportfolio\.schema\.json\b/g, "site.schema.json"],
  [/(?<![\w/.-])portfolio\.json\b/g, "site.json"],
  [/\bportfolio-validator\b/g, "profile-validator"],
  [/\bportfolio-check\b/g, "site-check"],
  [/\bgenerate-portfolio-contract\b/g, "generate-profile-contract"],
  [/\bportfolio-icons\b/g, "site-icons"],
  [/\bportfolio-content\b/g, "site-content"],
  [/(\.\.?\/)portfolio\.json\b/g, "$1site.json"],
  // The same names escaped inside regular expressions.
  [/(?<![\w/.-])portfolio\\\.json\b/g, "site\\.json"],
  [/\bsrc\\\/portfolio\b/g, "src\\/site"],
  [/@\\\/portfolio\b/g, "@\\/site"],
  [/\(\?:portfolio\|config\|/g, "(?:site|config|"],
  [/\bsrc\/portfolio\b/g, "src/site"],
  [/("src",\s*)"portfolio"/g, '$1"site"'],
  [/@\/portfolio\b/g, "@/site"],
  [/(["'](?:\.\.?\/)+)portfolio\//g, "$1site/"],
  [/\bPortfolioConfig\b/g, "SiteProfile"],
  [/\bAuthorPortfolio\b/g, "AuthorProfile"],
  [/\bpublishedPortfolio\b/g, "publishedProfile"],
  [/\bvalidatePortfolio\b/g, "validateProfile"],
  [/\bportfolioSeo\b/g, "siteSeo"],
  [/\bdemoPortfolio\b/g, "demoProfile"],
  [/\bgeneratedPortfolio\b/g, "generatedProfile"],
  [/\bFilledPortfolioIcon\b/g, "FilledSiteIcon"],
  [/\bPortfolio(\w*Icon(?:Props)?)\b/g, "Site$1"],
  [
    /\bPortfolio(Project\w*|Media\w*|RichTextSegment|StorySegment)\b/g,
    "Site$1",
  ],
  [/\bInvalid portfolio\b/g, "Invalid site profile"],
  [/\bGenerated portfolio contract\b/g, "Generated profile contract"],
  [/\bportfolio authoring files\b/g, "profile authoring files"],
  [/\bclean portfolio\b/g, "clean profile"],
];

/**
 * The profile object the site module exports is `profile`. Only files that
 * import it (or define it) are touched, and only the identifier: a path such
 * as /portfolio/ or a class such as .portfolio-experience keeps its name.
 */
const PROFILE_EXPORT =
  /import\s*\{[^}]*\bportfolio\b[^}]*\}\s*from\s*["']@\/site["']|export const portfolio\b/;
const PROFILE_IDENTIFIER = /(?<![\w/.$-])portfolio(?![\w/$-])/g;

const TEXT = /\.(?:[cm]?[jt]sx?|d\.cts|json|md|ya?ml|css|py|html|txt)$/;
// History, captured pixels, publication output and author content keep what
// they say; the lockfile is npm's.
const SKIP =
  /^(?:CHANGELOG\.md|package-lock\.json|qa\/baselines\/|public\/|content\/(?!.*README\.md$)|scripts\/codemods\/)/;

function git(root, args) {
  return execFileSync("git", args, { cwd: root, encoding: "utf8" });
}

export function rewrite(source, { profileModule = false } = {}) {
  let next = source;
  for (const [pattern, replacement] of REWRITES)
    next = next.replace(pattern, replacement);
  if (profileModule || PROFILE_EXPORT.test(next))
    next = next.replace(PROFILE_IDENTIFIER, "profile");
  return next;
}

/**
 * Prettier's verdict on a file before the rewrite decides whether the result
 * is formatted: a formatted file stays formatted (shorter names can change
 * line breaks), an unformatted one is not reformatted as a side effect.
 */
async function formatter(root) {
  try {
    const prettier = await import("prettier");
    return async (file, before, after) => {
      const options = {
        ...(await prettier.resolveConfig(path.join(root, file))),
        filepath: path.join(root, file),
      };
      return (await prettier.check(before, options))
        ? prettier.format(after, options)
        : after;
    };
  } catch {
    return async (_file, _before, after) => after;
  }
}

export async function renameSiteFiles(root, { dryRun = false } = {}) {
  const format = await formatter(root);
  const moved = [];
  for (const [from, to] of MOVES) {
    if (!fs.existsSync(path.join(root, from))) continue;
    if (fs.existsSync(path.join(root, to)))
      throw new Error(`Both ${from} and ${to} exist; resolve that first.`);
    if (!dryRun) {
      fs.mkdirSync(path.dirname(path.join(root, to)), { recursive: true });
      git(root, ["mv", from, to]);
    }
    moved.push(`${from} -> ${to}`);
  }
  const changed = [];
  const files = git(root, ["ls-files", "-z"]).split("\0").filter(Boolean);
  for (const file of files) {
    if (!TEXT.test(file) || SKIP.test(file)) continue;
    const absolute = path.join(root, file);
    const source = readIfPresent(absolute);
    if (source === null) continue;
    if (source.includes("site-names: keep")) continue;
    const rewritten = rewrite(source, {
      profileModule: file === "src/site/index.ts",
    });
    if (rewritten === source) continue;
    const next = await format(file, source, rewritten);
    if (!dryRun) fs.writeFileSync(absolute, next);
    changed.push(file);
  }
  return { moved, changed };
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  const dryRun = process.argv.includes("--dry-run");
  const root = git(process.cwd(), ["rev-parse", "--show-toplevel"]).trim();
  const { moved, changed } = await renameSiteFiles(root, { dryRun });
  for (const line of moved) console.log(`move    ${line}`);
  for (const file of changed) console.log(`rewrite ${file}`);
  console.log(
    moved.length || changed.length
      ? `${dryRun ? "Would change" : "Changed"} ${moved.length} paths and ${changed.length} files.${dryRun ? "" : " Run npm run plugins:generate and npm run content:build, then review the diff."}`
      : "Nothing to rename.",
  );
}

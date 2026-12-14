// One site, one repository. The framework repository publishes tagged
// releases on `main`; each delivered site lives in its own repository
// (private for a client) with two branches:
//
//   main      the framework at a release tag, never edited in the site
//   personal  the site: its profile, content, baselines and deployment
//
// so every check of the framework's own repository (the profile boundary,
// visual baselines, the deploy workflow on `personal`) works unchanged.
// `upstream` points at the framework. See docs/SITES.md.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { isProfileOwnedPath, loadBranchPolicy } from "./profile-boundary.mjs";

const RELEASE_TAG = /^v\d+\.\d+\.\d+$/;

function git(cwd, args, options = {}) {
  return execFileSync("git", args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
    ...options,
  }).trim();
}

function tryGit(cwd, args) {
  try {
    return git(cwd, args);
  } catch {
    return null;
  }
}

const versionKey = (tag) =>
  tag
    .slice(1)
    .split(".")
    .map((part) => part.padStart(6, "0"))
    .join(".");

/** Release tags of the repository at `cwd`, newest first. */
export function releaseTags(cwd) {
  return (tryGit(cwd, ["tag", "--list", "v*"]) ?? "")
    .split(/\r?\n/)
    .filter((tag) => RELEASE_TAG.test(tag))
    .sort((a, b) => versionKey(b).localeCompare(versionKey(a)));
}

/** The file a release needs to create and upgrade site repositories. */
export const SITE_TOOLING = "scripts/site-repo.mjs";

/** Whether the release at `tag` has the site commands, so a site made from
 * it can upgrade itself. */
export function supportsSites(cwd, tag) {
  return tryGit(cwd, ["cat-file", "-e", `${tag}:${SITE_TOOLING}`]) !== null;
}

function resolveTag(cwd, tag) {
  const tags = releaseTags(cwd);
  if (tag === undefined) {
    if (!tags.length)
      throw new Error(
        "No release tag (vX.Y.Z) found. Fetch the tags first: git fetch --tags",
      );
    return tags[0];
  }
  if (!tags.includes(tag))
    throw new Error(`Unknown release tag: ${tag}. Known: ${tags.join(", ")}`);
  return tag;
}

function assertClean(cwd) {
  if (git(cwd, ["status", "--porcelain"]))
    throw new Error("Commit or stash the working tree changes first.");
}

/**
 * Creates a site repository in `directory` from the framework at `root`:
 * `main` at the release tag, `personal` started from it, `upstream` set to
 * the framework's own remote when it has one. Returns what it did.
 */
export function createSite(root, directory, { tag, dryRun = false } = {}) {
  const target = path.resolve(directory);
  if (fs.existsSync(target) && fs.readdirSync(target).length)
    throw new Error(`${target} already exists and is not empty.`);
  const release = resolveTag(root, tag);
  // A site on an older release would have no site upgrade to follow the
  // next one with.
  if (!supportsSites(root, release))
    throw new Error(
      `FolioWeave ${release} predates site repositories: a site made from it could not run site upgrade. ${tag === undefined ? "Wait for the next release, or name a newer tag with --tag." : "Choose a newer release."}`,
    );
  const policy = loadBranchPolicy(root);
  const upstream = tryGit(root, ["remote", "get-url", "origin"]) ?? root;
  const plan = {
    directory: target,
    tag: release,
    upstream,
    branches: ["main", policy.personalBranch],
  };
  if (dryRun) return plan;
  git(path.dirname(target), [
    "clone",
    "--quiet",
    "--no-checkout",
    "--origin",
    "upstream",
    root,
    target,
  ]);
  // Every release tag, so a later upgrade can name any of them.
  git(target, ["fetch", "--quiet", "--tags", "upstream"]);
  git(target, ["checkout", "--quiet", "-B", "main", release]);
  git(target, ["checkout", "--quiet", "-B", policy.personalBranch]);
  // The clone's own default branch (develop, say) is framework work.
  for (const branch of git(target, [
    "for-each-ref",
    "--format=%(refname:short)",
    "refs/heads",
  ]).split(/\r?\n/))
    if (branch && !plan.branches.includes(branch))
      git(target, ["branch", "--quiet", "-D", branch]);
  git(target, ["remote", "set-url", "upstream", upstream]);
  // Upstream is read-only from a site: nothing is ever pushed back to it.
  git(target, ["remote", "set-url", "--push", "upstream", "no-push"]);
  return plan;
}

/**
 * Moves a site repository to a newer release: fast-forwards `main` to the
 * tag and merges it into `personal`. Stops on a conflict with the merge
 * left in place for the author to finish.
 */
export function upgradeSite(root, { tag, dryRun = false, fetch = true } = {}) {
  if (tryGit(root, ["remote", "get-url", "upstream"]) === null)
    throw new Error(
      "This repository has no upstream remote. Run site upgrade in a site repository made by npm run folio -- site create.",
    );
  const policy = loadBranchPolicy(root);
  assertClean(root);
  if (fetch) git(root, ["fetch", "--quiet", "--tags", "upstream"]);
  const release = resolveTag(root, tag);
  const current = tryGit(root, ["describe", "--tags", "--abbrev=0", "main"]);
  if (tryGit(root, ["merge-base", "--is-ancestor", "main", release]) === null)
    throw new Error(
      `main has commits that are not in ${release}. main carries the framework only; move site work to ${policy.personalBranch}.`,
    );
  const plan = { from: current, tag: release, branch: policy.personalBranch };
  if (dryRun || current === release) return { ...plan, changed: false };
  const start = git(root, ["branch", "--show-current"]);
  git(root, ["checkout", "--quiet", "main"]);
  git(root, ["merge", "--quiet", "--ff-only", release]);
  git(root, ["checkout", "--quiet", policy.personalBranch]);
  let kept = [];
  try {
    git(root, [
      "merge",
      "--quiet",
      "--no-edit",
      "-m",
      `Upgrade to FolioWeave ${release}`,
      "main",
    ]);
  } catch {
    kept = keepSiteContent(root, [policy, loadBranchPolicy(root)]);
    const conflicts = unmerged(root);
    if (conflicts.length)
      throw new Error(
        `Merging ${release} into ${policy.personalBranch} stopped on conflicts in framework files:\n${conflicts.join("\n")}\nTake the framework's version (a site does not change framework code), then commit and continue with the steps in docs/SITES.md.`,
      );
    git(root, ["commit", "--quiet", "--no-edit"]);
  }
  if (start && start !== policy.personalBranch && start !== "main")
    git(root, ["checkout", "--quiet", start]);
  return { ...plan, changed: true, kept };
}

function unmerged(root) {
  return git(root, ["diff", "--name-only", "--diff-filter=U"])
    .split(/\r?\n/)
    .filter(Boolean);
}

/**
 * Resolves the merge's conflicts in the site's own files (its profile, media
 * and generated output; `policies` are the branch policies before and after
 * the release) by keeping the site's version. A release changes those files
 * only for its example profile; the content build regenerates the outputs
 * from the site's profile afterwards. Returns the files it resolved.
 */
function keepSiteContent(root, policies) {
  const owned = unmerged(root).filter((file) =>
    policies.some((policy) => isProfileOwnedPath(policy, file)),
  );
  for (const file of owned) {
    // Stage 2 is the site's side; without one the site had removed the file.
    if (tryGit(root, ["checkout", "--ours", "--", file]) !== null)
      git(root, ["add", "--", file]);
    else git(root, ["rm", "--quiet", "--force", "--", file]);
  }
  return owned;
}

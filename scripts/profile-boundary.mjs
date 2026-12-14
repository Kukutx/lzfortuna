import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { SELECTION_OUTPUTS } from "../src/core/extensions.mjs";
import {
  DEMO_PROFILE,
  PROFILE_FILE,
  PROFILE_OUTPUTS,
} from "../src/core/profile-files.mjs";

function readJson(filename) {
  return JSON.parse(fs.readFileSync(filename, "utf8"));
}

export function loadBranchPolicy(root) {
  return readJson(path.join(root, "governance", "branch-policy.json"));
}

/** Files that follow the author's profile: the profile, its content outputs
 * and whatever the selected template and plugins regenerate. A policy from
 * an older release may still list files of its own. */
export function profileOwnedFiles(policy) {
  return [
    ...new Set([
      PROFILE_FILE,
      ...Object.values(PROFILE_OUTPUTS),
      ...SELECTION_OUTPUTS,
      ...(policy.profileSpecificFiles ?? []),
    ]),
  ];
}

/** Whether `file` (repository-relative, forward slashes) belongs to the
 * site's profile rather than to the shared framework. */
export function isProfileOwnedPath(policy, file) {
  if (policy.sharedExceptions.includes(file)) return false;
  if (profileOwnedFiles(policy).includes(file)) return true;
  return policy.personalOnlyPrefixes.some((prefix) => file.startsWith(prefix));
}

export function resolveBoundaryTarget(root, env = process.env) {
  if (env.BOUNDARY_TARGET) return env.BOUNDARY_TARGET;
  if (env.GITHUB_BASE_REF) return env.GITHUB_BASE_REF;
  if (env.GITHUB_REF_NAME) return env.GITHUB_REF_NAME;
  // Vercel checks the deployed commit out under its own local branch name, so
  // Git alone would report `master` for a production build of `personal`.
  if (env.VERCEL_GIT_COMMIT_REF) return env.VERCEL_GIT_COMMIT_REF;

  if (!fs.existsSync(path.join(root, ".git"))) return "snapshot";
  return execFileSync("git", ["branch", "--show-current"], {
    cwd: root,
    encoding: "utf8",
  }).trim();
}

/**
 * Refs to try, in order, as the tree the working tree is compared with.
 *
 * The personal tree is always measured against main, including inside a pull
 * request whose base is personal: compared with its own base, a main sync
 * would be reported as reusable changes that exist only on personal.
 */
export function sharedBaseCandidates({
  personal,
  core,
  branch,
  env = process.env,
}) {
  const candidates = [];
  if (env.BOUNDARY_SHARED_BASE) candidates.push(env.BOUNDARY_SHARED_BASE);
  if (personal) candidates.push("origin/main", "main");
  else {
    if (env.GITHUB_BASE_REF)
      candidates.push(`origin/${env.GITHUB_BASE_REF}`, env.GITHUB_BASE_REF);
    if (core && branch) candidates.push(`origin/${branch}`, branch);
    else candidates.push("develop", "origin/develop", "main", "origin/main");
  }
  return [...new Set(candidates)];
}

/**
 * The paths that differ from `base` (committed or not, HEAD when there is no
 * base) plus untracked files. `git` runs a git
 * command and returns its output. Renames count as a deletion and an
 * addition: otherwise a shared file moved into a profile-owned folder would
 * list only its new, profile-owned name and the boundary would miss it.
 */
export function changedPathsSince(git, base) {
  const lines = (output) => output.split(/\r?\n/).filter(Boolean);
  const untracked = lines(git("ls-files", "--others", "--exclude-standard"));
  const tracked = lines(
    git("diff", "--name-only", "--no-renames", base ?? "HEAD", "--"),
  );
  return [...new Set([...tracked, ...untracked])].sort();
}

export function evaluateProfileBoundary(
  root,
  profile,
  { targetBranch = resolveBoundaryTarget(root) } = {},
) {
  const policy = loadBranchPolicy(root);
  const demoProfile = readJson(path.join(root, DEMO_PROFILE));
  const hasGitMetadata = fs.existsSync(path.join(root, ".git"));
  const canonicalSnapshot =
    !hasGitMetadata && isDeepStrictEqual(profile, demoProfile);
  const core =
    policy.coreBranches.includes(targetBranch) ||
    (targetBranch === "snapshot" && canonicalSnapshot);
  const personal = targetBranch === policy.personalBranch;
  const errors = [];

  if (core) {
    if (!isDeepStrictEqual(profile, demoProfile)) {
      errors.push(
        `${targetBranch} requires ${PROFILE_FILE} to match ${DEMO_PROFILE}.`,
      );
    }
  } else if (personal) {
    if (isDeepStrictEqual(profile, demoProfile)) {
      errors.push(
        `${policy.personalBranch} cannot publish the canonical demo profile from ${DEMO_PROFILE}.`,
      );
    }
  }

  return {
    policy,
    demoProfile,
    targetBranch,
    core,
    personal,
    errors,
  };
}

export function assertProfilePublicationAllowed(root, profile, options) {
  const result = evaluateProfileBoundary(root, profile, options);
  if (!result.errors.length) return result;

  throw new Error(
    `Profile publication blocked for ${result.targetBranch || "detached"}:\n` +
      result.errors.map((error) => `- ${error}`).join("\n"),
  );
}

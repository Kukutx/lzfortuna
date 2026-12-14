import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { qaTempRoot } from "./temp-directory.mjs";
import { createSite, releaseTags, upgradeSite } from "../scripts/site-repo.mjs";

const git = (cwd, ...args) =>
  execFileSync("git", args, { cwd, encoding: "utf8" }).trim();

function write(root, file, text) {
  fs.mkdirSync(path.dirname(path.join(root, file)), { recursive: true });
  fs.writeFileSync(path.join(root, file), text);
}

/** A framework repository with two releases and unreleased work on develop. */
function framework(t) {
  const sandbox = fs.mkdtempSync(path.join(qaTempRoot, "sites-"));
  t.after(() => fs.rmSync(sandbox, { recursive: true, force: true }));
  const root = path.join(sandbox, "framework");
  fs.mkdirSync(root);
  git(root, "init", "--quiet", "--initial-branch", "main");
  git(root, "config", "user.email", "qa@example.com");
  git(root, "config", "user.name", "QA");
  write(
    root,
    "governance/branch-policy.json",
    JSON.stringify({
      coreBranches: ["main", "develop"],
      personalBranch: "personal",
      profileSpecificFiles: ["site.json", "src/site/config.generated.ts"],
      personalOnlyPrefixes: ["content/"],
      sharedExceptions: ["content/README.md"],
    }),
  );
  write(root, "site.json", '{"name":"demo"}\n');
  write(root, "app.txt", "0\n");
  git(root, "add", ".");
  git(root, "commit", "--quiet", "-m", "before site repositories");
  git(root, "tag", "v1.8.0");
  write(root, "scripts/site-repo.mjs", "// site tooling\n");
  write(root, "app.txt", "1\n");
  git(root, "add", ".");
  git(root, "commit", "--quiet", "-m", "one");
  git(root, "tag", "v1.9.0");
  write(root, "app.txt", "2\n");
  git(root, "commit", "--quiet", "-am", "two");
  git(root, "tag", "v1.10.0");
  git(root, "switch", "--quiet", "-c", "develop");
  write(root, "app.txt", "unreleased\n");
  git(root, "commit", "--quiet", "-am", "work");
  return { sandbox, root };
}

test("release tags sort by version, not by text", (t) => {
  const { root } = framework(t);
  assert.deepEqual(releaseTags(root), ["v1.10.0", "v1.9.0", "v1.8.0"]);
});

test("a new site starts from a release, with main for the framework and personal for the site", (t) => {
  const { sandbox, root } = framework(t);
  const site = path.join(sandbox, "client");
  assert.equal(createSite(root, site, { dryRun: true }).tag, "v1.10.0");
  assert.equal(fs.existsSync(site), false, "a dry run creates nothing");
  createSite(root, site, { tag: "v1.9.0" });
  assert.equal(git(site, "branch", "--show-current"), "personal");
  assert.deepEqual(
    git(site, "for-each-ref", "--format=%(refname:short)", "refs/heads").split(
      "\n",
    ),
    ["main", "personal"],
  );
  assert.equal(
    git(site, "rev-parse", "main"),
    git(root, "rev-parse", "v1.9.0^{}"),
  );
  assert.equal(fs.readFileSync(path.join(site, "app.txt"), "utf8"), "1\n");
  assert.equal(git(site, "remote"), "upstream");
  assert.equal(git(site, "remote", "get-url", "--push", "upstream"), "no-push");
  assert.throws(() => createSite(root, site), /not empty/);
  assert.throws(
    () => createSite(root, path.join(sandbox, "x"), { tag: "v9.9.9" }),
    /Unknown release tag/,
  );
  // A site on a release without the site commands could not upgrade itself.
  assert.throws(
    () => createSite(root, path.join(sandbox, "y"), { tag: "v1.8.0" }),
    /v1\.8\.0 predates site repositories/,
  );
  assert.equal(fs.existsSync(path.join(sandbox, "y")), false);
});

test("a site upgrade moves main to the release and merges it into the site", (t) => {
  const { sandbox, root } = framework(t);
  const site = path.join(sandbox, "client");
  createSite(root, site, { tag: "v1.9.0" });
  git(site, "config", "user.email", "qa@example.com");
  git(site, "config", "user.name", "QA");
  // The site's own change, on its own branch.
  write(site, "site.json", '{"name":"client"}\n');
  git(site, "commit", "--quiet", "-am", "client profile");
  // Local upstream: fetching it needs no network.
  git(site, "remote", "set-url", "upstream", root);
  assert.equal(upgradeSite(site, { dryRun: true }).changed, false);
  const result = upgradeSite(site);
  assert.deepEqual(result, {
    from: "v1.9.0",
    tag: "v1.10.0",
    branch: "personal",
    changed: true,
    kept: [],
  });
  assert.equal(
    git(site, "rev-parse", "main"),
    git(root, "rev-parse", "v1.10.0^{}"),
  );
  assert.equal(git(site, "branch", "--show-current"), "personal");
  assert.equal(fs.readFileSync(path.join(site, "app.txt"), "utf8"), "2\n");
  assert.equal(
    fs.readFileSync(path.join(site, "site.json"), "utf8"),
    '{"name":"client"}\n',
  );
  assert.equal(upgradeSite(site).changed, false, "already current");

  // main carries the framework only.
  git(site, "switch", "--quiet", "main");
  write(site, "app.txt", "edited in the site\n");
  git(site, "commit", "--quiet", "-am", "wrong branch");
  assert.throws(
    () => upgradeSite(site, { tag: "v1.10.0" }),
    /main has commits/,
  );
  write(site, "dirty.txt", "x");
  assert.throws(() => upgradeSite(site), /Commit or stash/);
});

/** A site made from v1.10.0 with its own profile and generated output. */
function clientSite(t) {
  const { sandbox, root } = framework(t);
  const site = path.join(sandbox, "client");
  createSite(root, site, { tag: "v1.10.0" });
  git(site, "config", "user.email", "qa@example.com");
  git(site, "config", "user.name", "QA");
  git(site, "remote", "set-url", "upstream", root);
  write(site, "site.json", '{"name":"client"}\n');
  write(site, "src/site/config.generated.ts", "client\n");
  write(site, "content/blogs/hello.md", "# Hello\n");
  git(site, "add", ".");
  git(site, "commit", "--quiet", "-m", "client site");
  return { root, site };
}

/** A framework release that also changes the example profile. */
function release(root, tag, files) {
  git(root, "switch", "--quiet", "main");
  for (const [file, text] of Object.entries(files)) write(root, file, text);
  git(root, "add", ".");
  git(root, "commit", "--quiet", "-m", tag);
  git(root, "tag", tag);
}

test("a release that changes the example profile keeps the site's own and finishes the merge", (t) => {
  const { root, site } = clientSite(t);
  release(root, "v1.11.0", {
    "site.json": '{"name":"demo, updated"}\n',
    "src/site/config.generated.ts": "demo, updated\n",
    "app.txt": "3\n",
  });
  const result = upgradeSite(site);
  assert.deepEqual(result.kept, ["site.json", "src/site/config.generated.ts"]);
  assert.equal(
    git(site, "status", "--porcelain"),
    "",
    "the merge is committed",
  );
  assert.equal(git(site, "log", "-1", "--format=%P").split(" ").length, 2);
  assert.equal(
    fs.readFileSync(path.join(site, "site.json"), "utf8"),
    '{"name":"client"}\n',
  );
  assert.equal(
    fs.readFileSync(path.join(site, "src/site/config.generated.ts"), "utf8"),
    "client\n",
  );
  assert.equal(fs.readFileSync(path.join(site, "app.txt"), "utf8"), "3\n");
  assert.equal(fs.existsSync(path.join(site, "content/blogs/hello.md")), true);
});

test("a conflict in framework code stops the upgrade and names the files", (t) => {
  const { root, site } = clientSite(t);
  // Framework code edited inside the site, which the boundary check refuses.
  write(site, "app.txt", "patched in the site\n");
  git(site, "commit", "--quiet", "-am", "patch");
  release(root, "v1.11.0", {
    "site.json": '{"name":"demo, updated"}\n',
    "app.txt": "3\n",
  });
  assert.throws(
    () => upgradeSite(site),
    /conflicts in framework files:\napp\.txt\n/,
  );
  // The site's profile is already resolved; only the framework file is left.
  assert.equal(git(site, "diff", "--name-only", "--diff-filter=U"), "app.txt");
  assert.equal(
    fs.readFileSync(path.join(site, "site.json"), "utf8"),
    '{"name":"client"}\n',
  );
});

test("site upgrade refuses a repository without an upstream", (t) => {
  const { root } = framework(t);
  assert.throws(() => upgradeSite(root), /no upstream remote/);
});

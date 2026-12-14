import { seedProjectDefinitions, publishFixture as publishContent } from "./project-fixture.mjs";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { qaTempRoot } from "./temp-directory.mjs";
import path from "node:path";
import { createRequire } from "node:module";
import test from "node:test";
import { createHash } from "node:crypto";
import {
  collectAssets,
  localAssetPath,
  publishedProfile,
  validatePublicationLinks,
} from "../src/site/content-policy.mjs";
import {
  prepareContent,
  generatedOutputs,
} from "../scripts/content-build.mjs";
import { commitGeneratedOutputs } from "../scripts/atomic-output.mjs";
import { publishedCustomBlogPosts } from "../src/blog/content-core.mjs";
import { resolveExtensions } from "../src/core/extensions.mjs";
import { DEMO_PROFILE, PROFILE_FILE } from "../src/core/profile-files.mjs";

const root = path.resolve(import.meta.dirname, "..");
const personal = JSON.parse(
  await fs.readFile(path.join(root, PROFILE_FILE), "utf8"),
);
const demo = JSON.parse(
  await fs.readFile(path.join(root, DEMO_PROFILE), "utf8"),
);

test("published asset bytes are the validated snapshot, not deferred source reads", async () => {
  const temporary = await fs.mkdtemp(
    path.join(qaTempRoot, "folioweave-content-test-"),
  );
  try {
    // This fixture supplies no author's posts or routes. Start from the known
    // demo contract rather than inheriting arbitrary links from their profile.
    const config = structuredClone(demo);
    config.features.work = false;
    config.projects = [];
    for (const asset of collectAssets(config)) {
      const relative = path.join(
        asset.startsWith("/portfolio/") ? "content/assets" : "public",
        asset.slice(1),
      );
      await fs.mkdir(path.dirname(path.join(temporary, relative)), {
        recursive: true,
      });
      await fs.copyFile(
        path.join(root, relative),
        path.join(temporary, relative),
      );
    }
    await fs.copyFile(
      path.join(root, "site.schema.json"),
      path.join(temporary, "site.schema.json"),
    );
    await fs.mkdir(path.join(temporary, "src/blog"), { recursive: true });
    await fs.writeFile(
      path.join(temporary, "src/blog/custom-posts.json"),
      "[]",
    );
    await fs.mkdir(path.join(temporary, "content/blogs"), { recursive: true });

    const originalPreview = config.site.assets.socialPreview;
    const originalRelative = path.join(
      originalPreview.startsWith("/portfolio/") ? "content/assets" : "public",
      originalPreview.slice(1),
    );
    const snapshotPath = `/portfolio/profile/snapshot-test${path.extname(originalPreview)}`;
    const snapshotSource = path.join(
      temporary,
      "content/assets",
      snapshotPath.slice(1),
    );
    await fs.mkdir(path.dirname(snapshotSource), { recursive: true });
    await fs.copyFile(path.join(temporary, originalRelative), snapshotSource);
    config.site.assets.socialPreview = snapshotPath;

    await seedProjectDefinitions(temporary);
    const plan = await prepareContent(temporary, config);
    const output = generatedOutputs(plan, temporary).find(
      (item) => item.target === "public/portfolio",
    );
    const entry = output.files.find(
      ([name]) => name === snapshotPath.slice("/portfolio/".length),
    );
    assert.ok(entry, "snapshot fixture must be published");
    const [name, bytes] = entry;
    assert.ok(
      Buffer.isBuffer(bytes),
      `${name} must be a validated byte snapshot`,
    );
    assert.equal(bytes.length, plan.media[snapshotPath].bytes);
    assert.equal(
      createHash("sha256").update(bytes).digest("hex"),
      plan.media[snapshotPath].sha256,
    );
  } finally {
    await fs.rm(temporary, { recursive: true });
  }
});

test("Markdown-only downloads are published; draft downloads stay in source", async () => {
  const temporary = await fs.mkdtemp(
    path.join(qaTempRoot, "folioweave-content-test-"),
  );
  try {
    const config = structuredClone(demo);
    config.features.resume = false;
    config.features.work = false;
    config.projects = [];
    const downloadPath = "/portfolio/downloads/test.pdf";
    for (const asset of collectAssets(config)) {
      const relative = path.join(
        asset.startsWith("/portfolio/") ? "content/assets" : "public",
        asset.slice(1),
      );
      await fs.mkdir(path.dirname(path.join(temporary, relative)), {
        recursive: true,
      });
      await fs.copyFile(
        path.join(root, relative),
        path.join(temporary, relative),
      );
    }
    await fs.copyFile(
      path.join(root, "site.schema.json"),
      path.join(temporary, "site.schema.json"),
    );
    await fs.mkdir(path.join(temporary, "src/blog"), { recursive: true });
    await fs.writeFile(
      path.join(temporary, "src/blog/custom-posts.json"),
      "[]",
    );
    await fs.mkdir(path.join(temporary, "content/blogs"), { recursive: true });
    const downloadSource = path.join(
      temporary,
      "content/assets",
      downloadPath.slice(1),
    );
    await fs.mkdir(path.dirname(downloadSource), { recursive: true });
    await fs.writeFile(
      downloadSource,
      "%PDF-1.4\n% FolioWeave test download\n",
    );
    const article = (draft) =>
      `---\ntitle: Download\ndate: 2026-01-01\ndescription: Test\ndraft: ${draft}\n---\n\n[Download](${downloadPath}#page=2)`;
    const filename = path.join(temporary, "content/blogs/download.md");
    await fs.writeFile(filename, article(false));
    await seedProjectDefinitions(temporary);
    const published = await prepareContent(temporary, config);
    assert.ok(published.media[downloadPath]);
    await publishContent(published, temporary);
    assert.deepEqual(
      await fs.readFile(path.join(temporary, "public", downloadPath.slice(1))),
      published.assets[downloadPath],
    );
    await fs.writeFile(filename, article(true));
    const draft = await prepareContent(temporary, config);
    assert.equal(draft.media[downloadPath], undefined);
    await publishContent(draft, temporary);
    await assert.rejects(
      fs.access(path.join(temporary, "public", downloadPath.slice(1))),
      { code: "ENOENT" },
    );
    await fs.access(downloadSource);
    await fs.writeFile(
      filename,
      article(false) + "\n\n[Broken](/blogs/unpublished)",
    );
    await assert.rejects(
      prepareContent(temporary, config),
      /unpublished route/,
    );
  } finally {
    assert.equal(path.dirname(temporary), qaTempRoot);
    assert.ok(path.basename(temporary).startsWith("folioweave-content-test-"));
    await fs.rm(temporary, { recursive: true });
  }
});

test("an incomplete rollback retains the journal and blocks further writers", async (t) => {
  const temporary = await fs.mkdtemp(
    path.join(qaTempRoot, "folioweave-content-test-"),
  );
  const rename = fs.rename;
  try {
    await fs.mkdir(path.join(temporary, "public/portfolio"), {
      recursive: true,
    });
    await fs.writeFile(
      path.join(temporary, "public/portfolio/old.txt"),
      "recover me",
    );
    await fs.mkdir(path.join(temporary, "src"));
    t.mock.method(fs, "rename", async (from, to) => {
      if (
        from === path.join(temporary, "public/portfolio") &&
        path.basename(to) === "next-0"
      )
        throw Object.assign(new Error("simulated locked output"), {
          code: "EACCES",
        });
      return rename(from, to);
    });
    await assert.rejects(
      commitGeneratedOutputs(temporary, [
        { target: "public/portfolio", files: [] },
        { target: "src/blog/posts.generated.ts", contents: "new" },
      ], {
        // Introduce the obstruction after staging. A pre-existing file parent
        // fails during reads as ENOTDIR on Linux, before rollback is exercised.
        beforeCommit: () => fs.writeFile(path.join(temporary, "src/blog"), "obstruction"),
      }),
      /rollback needs recovery/,
    );
    const lock = JSON.parse(
      await fs.readFile(
        path.join(temporary, ".generated/content.lock"),
        "utf8",
      ),
    );
    const journal = JSON.parse(
      await fs.readFile(path.join(lock.transaction, "journal.json"), "utf8"),
    );
    assert.equal(journal[0].target, path.join(temporary, "public/portfolio"));
    assert.equal(
      await fs.readFile(path.join(journal[0].backup, "old.txt"), "utf8"),
      "recover me",
    );
    // The lock was kept by this process after the failed rollback. Waiting
    // would never release it, so the error has to point at the recovery.
    await assert.rejects(commitGeneratedOutputs(temporary, []), {
      code: "EEXIST",
      message:
        /stopped while replacing outputs: recover from .*content-transaction-/,
    });
  } finally {
    t.mock.restoreAll();
    assert.equal(path.dirname(temporary), qaTempRoot);
    assert.ok(path.basename(temporary).startsWith("folioweave-content-test-"));
    await fs.rm(temporary, { recursive: true });
  }
});

test("personal and demo profiles validate through the same pipeline", async () => {
  for (const config of [personal, demo]) {
    const plan = await prepareContent(root, config);
    assert.ok(plan.routes.includes("/"));
    assert.ok(
      Object.values(plan.media).every(
        (entry) => entry.bytes > 0 && entry.sha256.length === 64,
      ),
    );
  }
});

test("a custom post is published only while its page is registered", () => {
  const post = {
    slug: "making-of",
    href: "/blogs/making-of",
    title: "Making of",
  };
  assert.deepEqual(
    publishedCustomBlogPosts([post], [{ path: "/blogs/making-of" }]),
    [post],
  );
  assert.deepEqual(publishedCustomBlogPosts([post], []), []);
});

test("disabled content is retained in source but stripped from payload and publication", async () => {
  const config = structuredClone(personal);
  config.projects.forEach((project) => {
    project.enabled = false;
  });
  // A hero brand may link to a project; with every project off it must not.
  config.hero.summary.forEach((part) => {
    if (part.brand) delete part.brand.project;
  });
  Object.assign(config.features, {
    about: false,
    photography: false,
    resume: false,
  });
  const plan = await prepareContent(root, config);
  const payload = publishedProfile(config);
  assert.deepEqual(payload.projects, []);
  assert.deepEqual(payload.about.story, []);
  assert.deepEqual(payload.photography.images, []);
  assert.equal(payload.site.resume.pdf, "");
  const live = collectAssets(payload);
  for (const asset of collectAssets(config.projects)) {
    if (!live.has(asset)) assert.equal(plan.media[asset], undefined, asset);
  }
});

test("unsafe paths and unpublished links fail before writing", async () => {
  for (const value of [
    "/../secret.png",
    "/%2e%2e/secret.png",
    "/foo\\secret.png",
  ]) {
    assert.throws(() => localAssetPath(value), /Unsafe/);
  }
  assert.equal(localAssetPath("//example.com/photo.png"), null);
  // Text that merely starts with a slash is not a path.
  assert.equal(localAssetPath("/ hg"), null);
  assert.deepEqual(
    [...collectAssets({ note: "/ per person", image: "/a/b.png" })],
    ["/a/b.png"],
  );
  const config = structuredClone(personal);
  config.site.navigation.push({
    label: "Broken",
    href: "/unpublished",
    sectionId: null,
  });
  assert.throws(() => validatePublicationLinks(config), /unpublished/);
  config.features.work = "yes";
  await assert.rejects(prepareContent(root, config), /Invalid site profile/);
});

test("the site origin and contact email are canonical before they are published", () => {
  // The sitemap and canonical URLs append paths to the origin.
  for (const origin of [
    "https://example.com/",
    "https://example.com/portfolio",
    "https://Example.com",
    "https://example.com:443",
    "example.com",
    "ftp://example.com",
  ]) {
    const config = structuredClone(personal);
    config.site.origin = origin;
    assert.throws(
      () => validatePublicationLinks(config),
      /site\.origin must be a canonical origin/,
      origin,
    );
  }
  // The message names the form to use whenever one can be derived.
  const messy = structuredClone(personal);
  messy.site.origin = "https://Example.com:443/me";
  assert.throws(
    () => validatePublicationLinks(messy),
    /such as https:\/\/example\.com; received https:\/\/Example\.com:443\/me/,
  );
  // A profile may have no email address (a shop); one it has must be valid.
  const config = structuredClone(personal);
  config.site.contact = {
    helloSubject: "Hello",
    hiSubject: "Hi",
    ...config.site.contact,
    email: "me at example",
  };
  assert.throws(
    () => validatePublicationLinks(config),
    /site\.contact\.email is not an email address/,
  );
  // Leaving the contact out adds no error of its own, whatever else the
  // active profile links to.
  const outcome = (profile) => {
    try {
      validatePublicationLinks(profile);
      return null;
    } catch (error) {
      return error.message;
    }
  };
  delete config.site.contact;
  assert.equal(outcome(config), outcome(structuredClone(personal)));
});

test("a hero brand links to a project or to an https page, not both", () => {
  const validate = createRequire(import.meta.url)("../src/site/profile-validator.cjs");
  const withBrand = (brand) => {
    const config = structuredClone(demo);
    config.hero.roleLine = [{ text: "Developer at " }, { brand: { name: "Company", icon: "/media/icon.png", ...brand } }];
    return validate(config);
  };
  assert.equal(withBrand({}), true);
  assert.equal(withBrand({ href: "https://www.linkedin.com/company/example/" }), true);
  assert.equal(withBrand({ href: "http://example.com/" }), false);
  assert.equal(withBrand({ href: "/blogs" }), false);
  assert.equal(withBrand({ href: "https://example.com/", project: "example" }), false);
});

test("a moved address reads the same on every host", () => {
  // Next reads ( ) { } + ! as path patterns and Firebase reads [ ] { } ! as
  // globs, so such a `from` would move different addresses on each host.
  const validate = createRequire(import.meta.url)("../src/site/profile-validator.cjs");
  const moving = (from) => {
    const config = structuredClone(demo);
    config.deployment = {
      provider: "vercel",
      providers: { vercel: {} },
      redirects: [{ from, to: "/" }],
    };
    return validate(config);
  };
  for (const from of ["/old", "/services/sewing", "/chi-siamo", "/关于"])
    assert.equal(moving(from), true, from);
  for (const from of ["/old(.*)", "/a+b", "/x{1}", "/[a]", "/!x", "/a:b", "/a*"])
    assert.equal(moving(from), false, from);
});

test("a profile joins the HSTS preload list only on the list's terms", () => {
  const validate = createRequire(import.meta.url)("../src/site/profile-validator.cjs");
  const accepts = (hsts) => {
    const config = structuredClone(demo);
    config.deployment = { provider: "vercel", providers: { vercel: {} }, hsts };
    return validate(config);
  };
  for (const hsts of [
    {},
    { maxAge: 0 },
    { includeSubDomains: true },
    { includeSubDomains: true, preload: true },
    { includeSubDomains: true, preload: true, maxAge: 31536000 },
    { preload: false },
  ])
    assert.equal(accepts(hsts), true, JSON.stringify(hsts));
  for (const hsts of [
    { preload: true },
    { includeSubDomains: false, preload: true },
    { includeSubDomains: true, preload: true, maxAge: 86400 },
    { maxAge: -1 },
    { maxAge: 1.5 },
  ])
    assert.equal(accepts(hsts), false, JSON.stringify(hsts));
});

test("a hero brand links only to an enabled project", () => {
  // The demo contract always has an enabled project; an author's may not.
  const config = structuredClone(demo);
  config.features.work = true;
  const project = config.projects.find((item) => item.enabled !== false);
  config.hero.summary = [
    { text: "Building " },
    { brand: { name: "Product", icon: "/media/icon.png", project: project.id } },
  ];
  // Other checks in this policy may still object to the fixture; only the
  // brand rule is under test here.
  const brandProblem = () => {
    try {
      validatePublicationLinks(config);
      return null;
    } catch (error) {
      return /Hero brand/.test(error.message) ? error.message : null;
    }
  };
  assert.equal(brandProblem(), null);
  config.hero.summary[1].brand.project = "missing";
  assert.throws(
    () => validatePublicationLinks(config),
    /Hero brand Product links to project "missing"/,
  );
  config.hero.summary[1].brand.project = project.id;
  project.enabled = false;
  assert.throws(() => validatePublicationLinks(config), /not an enabled project/);
});

test("a missing referenced asset names the file and how it is produced", async () => {
  const config = structuredClone(personal);
  // The resume is checked while it is shown; a profile without one (a shop)
  // shows it here with the social preview as its picture.
  config.features.resume = true;
  config.site.resume = {
    image: config.site.assets.socialPreview,
    downloadName: "Resume.pdf",
    ...config.site.resume,
    pdf: "/portfolio/resume/not-built-yet.pdf",
  };
  await assert.rejects(prepareContent(root, config), {
    code: "ENOENT",
    message:
      /Referenced asset \/portfolio\/resume\/not-built-yet\.pdf does not exist at content\/assets\/portfolio\/resume\/not-built-yet\.pdf\. If the resume is generated, run npm run resume:build first\./,
  });
});

test("profile image fields reject non-images and ambiguous path aliases", async () => {
  for (const image of [
    "/portfolio/resume/document.pdf",
    "/portfolio//photo.png",
    "/portfolio/photo.png?v=1",
    "/portfolio/%70hoto.png",
  ]) {
    const config = structuredClone(personal);
    config.hero.portraits = [image];
    await assert.rejects(
      prepareContent(root, config),
      /Invalid site profile/,
      image,
    );
  }
});

test("publication removes old output without removing author sources", async () => {
  const temporary = await fs.mkdtemp(
    path.join(qaTempRoot, "folioweave-content-test-"),
  );
  try {
    await fs.mkdir(path.join(temporary, "public/portfolio"), {
      recursive: true,
    });
    await fs.mkdir(path.join(temporary, "content/assets/portfolio"), {
      recursive: true,
    });
    await fs.writeFile(
      path.join(temporary, "public/portfolio/old.txt"),
      "old generated output",
    );
    await fs.writeFile(
      path.join(temporary, "content/assets/portfolio/draft.txt"),
      "author source",
    );
    await commitGeneratedOutputs(
      temporary,
      generatedOutputs(
        {
          config: personal,
          extensions: resolveExtensions(personal),
          media: {},
          routes: ["/"],
          posts: [],
          customPosts: [],
        },
        temporary,
      ),
    );
    assert.deepEqual(
      await fs.readdir(path.join(temporary, "public/portfolio")),
      [],
    );
    assert.equal(
      await fs.readFile(
        path.join(temporary, "content/assets/portfolio/draft.txt"),
        "utf8",
      ),
      "author source",
    );
  } finally {
    assert.equal(path.dirname(temporary), qaTempRoot);
    assert.ok(path.basename(temporary).startsWith("folioweave-content-test-"));
    await fs.rm(temporary, { recursive: true });
  }
});

test("an output failure restores previously replaced files", async () => {
  const temporary = await fs.mkdtemp(
    path.join(qaTempRoot, "folioweave-content-test-"),
  );
  try {
    await fs.mkdir(path.join(temporary, "public/portfolio"), {
      recursive: true,
    });
    await fs.mkdir(path.join(temporary, "src"));
    await fs.writeFile(
      path.join(temporary, "public/portfolio/old.txt"),
      "previous publication",
    );
    // A file in place of the parent directory forces failure after the first swap.
    await fs.writeFile(path.join(temporary, "src/blog"), "obstruction");
    await assert.rejects(
      commitGeneratedOutputs(temporary, [
        { target: "public/portfolio", files: [] },
        { target: "src/blog/posts.generated.ts", contents: "new output" },
      ]),
    );
    assert.equal(
      await fs.readFile(
        path.join(temporary, "public/portfolio/old.txt"),
        "utf8",
      ),
      "previous publication",
    );
    assert.equal(
      await fs.readFile(path.join(temporary, "src/blog"), "utf8"),
      "obstruction",
    );
    assert.deepEqual(await fs.readdir(path.join(temporary, ".generated")), []);
  } finally {
    assert.equal(path.dirname(temporary), qaTempRoot);
    assert.ok(path.basename(temporary).startsWith("folioweave-content-test-"));
    await fs.rm(temporary, { recursive: true });
  }
});

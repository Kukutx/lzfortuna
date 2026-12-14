import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import {
  DEMO_ART_DIRECTORY,
  PHOTO_TOLERANCE,
  demoArtFiles,
  demoPhotoSources,
  photoDifference,
} from "../scripts/demo-art.mjs";
import { collectAssets } from "../src/site/content-policy.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const reusableRoots = [
  "src/core",
  "src/blocks",
  "src/templates",
  "src/plugins",
  "src/blog",
  "src/components",
  "src/config",
  "src/content",
  "src/hooks",
  "src/lib",
];

function sourceFiles(relativeRoot) {
  const start = path.join(root, relativeRoot);
  if (!fs.existsSync(start)) return [];
  const visit = (directory) =>
    fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
      const absolute = path.join(directory, entry.name);
      if (entry.isDirectory()) return visit(absolute);
      if (/\.generated\.tsx?$/.test(entry.name)) return [];
      return /\.(?:[cm]?[jt]sx?|css|json)$/.test(entry.name) ? [absolute] : [];
    });
  return visit(start);
}

/** Products, people and brands of the site FolioWeave started from. None of
 * them belongs in the framework or its demo. */
const thirdPartyTerms = [
  "Gowtham Oleti",
  "gow88_",
  "oletigowtham",
  "Deepinder Goyal",
  "Zomato",
  "District by",
  "NotchShelf",
  "notchshelf",
  "Clipt",
  "clipt",
  "Brink",
  "Habee",
  "OG Walls",
  "ogwalls",
  "apps.apple.com",
  "play.google.com",
];

test("third-party brands stay out of the framework and its demo", () => {
  const leaks = [];
  for (const relativeRoot of reusableRoots) {
    for (const file of sourceFiles(relativeRoot)) {
      const source = fs.readFileSync(file, "utf8");
      const terms = thirdPartyTerms.filter((term) => source.includes(term));
      if (terms.length) {
        leaks.push({
          file: path.relative(root, file).replaceAll("\\", "/"),
          terms,
        });
      }
    }
  }
  assert.deepEqual(
    leaks,
    [],
    `Third-party brands in source: ${JSON.stringify(leaks)}`,
  );
});

test("canonical demo placeholders stay minimal and isolated", () => {
  const directory = path.join(root, "public", "assets", "demo");
  const files = fs.readdirSync(directory).sort();
  assert.deepEqual(files, [
    "example-resume.pdf",
    "example-resume.svg",
    "logo-placeholder.svg",
    "photo-01.svg",
    "photo-02.svg",
    "photo-03.svg",
    "photo-04.svg",
    "photo-wide.svg",
    "project-placeholder.svg",
  ]);

  const decorativeSvg =
    /<(?:path|circle|ellipse|polygon|polyline|image|linearGradient|radialGradient)\b/i;
  const externalAssetReference = /\b(?:href|src)=["']https?:\/\//i;
  for (const file of files.filter((name) => name.endsWith(".svg"))) {
    const source = fs.readFileSync(path.join(directory, file), "utf8");
    assert.equal(
      decorativeSvg.test(source),
      false,
      `${file} contains decorative SVG content`,
    );
    assert.equal(
      externalAssetReference.test(source),
      false,
      `${file} embeds remote content`,
    );
    for (const color of source.match(/#[0-9a-f]{6}/gi) ?? []) {
      const channels = [
        Number.parseInt(color.slice(1, 3), 16),
        Number.parseInt(color.slice(3, 5), 16),
        Number.parseInt(color.slice(5, 7), 16),
      ];
      assert.ok(
        Math.max(...channels) - Math.min(...channels) <= 4,
        `${file} uses non-neutral placeholder color ${color}`,
      );
    }
  }

  const demo = JSON.parse(
    fs.readFileSync(path.join(root, "governance", "demo-site.json"), "utf8"),
  );
  assert.equal(demo.site.identity.name, "Your Name");
  assert.equal(demo.site.contact.email, "hello@example.com");
  assert.equal(
    demo.photography.images.some((image) =>
      image.src.startsWith("/assets/demo/"),
    ),
    false,
    "Photography must not use template placeholders",
  );
  assert.equal(
    demo.projects.some((project) =>
      JSON.stringify(project.media).includes("/assets/demo/"),
    ),
    false,
    "Project showcase media must not use template placeholders",
  );

  const serialized = JSON.stringify(demo);
  for (const forbidden of thirdPartyTerms)
    assert.equal(
      serialized.includes(forbidden),
      false,
      `demo contains a third-party name or store link: ${forbidden}`,
    );
});

test("example artwork is exactly what its generator draws", async () => {
  const directory = path.join(root, DEMO_ART_DIRECTORY);
  const expected = demoArtFiles();
  const photos = demoPhotoSources();
  assert.deepEqual(
    fs.readdirSync(directory).sort(),
    [...Object.keys(expected), ...Object.keys(photos)].sort(),
  );
  // Shapes only: no text, fonts, raster images or remote references.
  const shapesOnly = (source, name) =>
    assert.doesNotMatch(
      source,
      /<(?:text|image|foreignObject|style|script)\b|https?:\/\/(?!www\.w3\.org)/i,
      name,
    );
  for (const [name, contents] of Object.entries(expected)) {
    const source = fs.readFileSync(path.join(directory, name), "utf8");
    assert.equal(
      source,
      contents,
      `${name} is stale: run node scripts/demo-art.mjs`,
    );
    shapesOnly(source, name);
  }
  // A photo is compared by what it shows, not byte for byte: WebP encoding
  // and SVG rasterization differ slightly between platforms.
  for (const [name, source] of Object.entries(photos)) {
    shapesOnly(source, name);
    const difference = await photoDifference(
      source,
      fs.readFileSync(path.join(directory, name)),
    );
    assert.ok(
      difference < PHOTO_TOLERANCE,
      `${name} no longer shows its drawing (mean difference ${difference.toFixed(1)}): run node scripts/demo-art.mjs`,
    );
  }
  const demo = JSON.parse(
    fs.readFileSync(path.join(root, "governance", "demo-site.json"), "utf8"),
  );
  const showcase = `/${DEMO_ART_DIRECTORY.replace(/^public\//, "")}/`;
  for (const project of demo.projects)
    for (const value of [
      project.icon,
      project.badge?.previewImage,
      JSON.stringify(project.media),
    ])
      if (value) assert.ok(value.includes(showcase), `${project.id}: ${value}`);
  // Everything else the example shows is a neutral placeholder or a site
  // asset of the framework itself, never media of a real person or product.
  const siteAssets = [
    "/ogportfolio-logo.webp",
    "/favicon.ico",
    "/apple-touch-icon.png",
  ];
  for (const asset of collectAssets(demo))
    assert.ok(
      asset.startsWith(showcase) ||
        asset.startsWith("/assets/demo/") ||
        siteAssets.includes(asset),
      `Example profile references unreviewed media: ${asset}`,
    );
});

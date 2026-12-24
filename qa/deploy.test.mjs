// npm run deploy: provider selection and the per-host configuration it writes.
import assert from "node:assert/strict";
import test from "node:test";
import fsSync from "node:fs";
import os from "node:os";
import path from "node:path";
import {
  cloudflareAssetHeaders,
  firebaseConfig,
  promoteDefaultLanguage,
  assertFlatSegmentFiles,
  removeUnpublished,
  target,
  wranglerConfig,
} from "../scripts/deploy.mjs";
import { languageRedirects, languageRewrites } from "../src/config/language-routes.mjs";
import { OPTIMISED_IMAGE_CACHE, withImageCaching } from "../src/config/image-cache.mjs";
import { securityHeaders } from "../src/config/security-headers.mjs";
import { nextRedirects, profileRedirects } from "../src/config/redirects.mjs";

const languages = JSON.parse(
  fsSync.readFileSync(new URL("../src/site/languages.generated.json", import.meta.url), "utf8"),
);

const profile = {
  site: { origin: "https://example.vercel.app" },
  deployment: {
    provider: "vercel",
    providers: {
      vercel: { project: "example" },
      cloudflare: {
        accountId: "0123456789abcdef0123456789abcdef",
        worker: "example",
        origin: "https://example.someone.workers.dev",
      },
    },
  },
};

test("an export with prefetch data in folders is refused", (t) => {
  const out = fsSync.mkdtempSync(path.join(os.tmpdir(), "export-"));
  t.after(() => fsSync.rmSync(out, { recursive: true, force: true }));
  fsSync.mkdirSync(path.join(out, "prodotti"));
  fsSync.writeFileSync(path.join(out, "prodotti", "__next.$d$language.__PAGE__.txt"), "");
  assertFlatSegmentFiles(out);
  fsSync.mkdirSync(path.join(out, "prodotti", "__next.$d$language"));
  assert.throws(() => assertFlatSegmentFiles(out), /flat file/);
});

test("the profile's provider is the default; another listed one can be named", () => {
  assert.equal(target(profile).provider, "vercel");
  assert.equal(target(profile, "cloudflare").provider, "cloudflare");
});

test("each provider builds with its own address, else the site's", () => {
  assert.equal(target(profile).origin, "https://example.vercel.app");
  assert.equal(target(profile, "cloudflare").origin, "https://example.someone.workers.dev");
});

test("the Cloudflare Worker config carries what the Next adapter needs", () => {
  const config = wranglerConfig(profile.deployment.providers.cloudflare);
  assert.equal(config.name, "example");
  assert.equal(config.account_id, "0123456789abcdef0123456789abcdef");
  assert.equal(config.main, "cloudflare-worker.mjs");
  assert.ok(config.compatibility_flags.includes("nodejs_compat"));
  assert.deepEqual(config.assets, { directory: ".open-next/assets", binding: "ASSETS" });
  assert.equal(config.services[0].service, "example", "the Worker can call itself");
  assert.equal(config.keep_names, false);
});

test("Firebase serves the export with the site's headers and the weather service allowed", () => {
  const { hosting } = firebaseConfig("example-site", [], { weather: true, network: {} });
  assert.equal(hosting.site, "example-site");
  assert.equal(hosting.public, "out");
  const headers = Object.fromEntries(hosting.headers[0].headers.map((h) => [h.key, h.value]));
  assert.match(headers["Content-Security-Policy"], /connect-src 'self'[^;]*https:\/\/api\.open-meteo\.com/);
  assert.match(headers["Strict-Transport-Security"], /max-age=/);
});

test("the weather service is allowed on a static host only when the profile shows the weather", () => {
  const policy = (options) =>
    firebaseConfig("example-site", [], { network: {}, ...options }).hosting.headers[0].headers.find(
      (h) => h.key === "Content-Security-Policy",
    ).value;
  assert.doesNotMatch(policy({ weather: false }), /open-meteo/);
  assert.match(policy({ weather: true }), /open-meteo/);
  assert.equal(target({ ...profile, features: { weather: true } }).weather, true);
  assert.equal(target(profile).weather, false);
});

test("Cloudflare static assets carry the same security headers as pages", () => {
  const network = { "frame-src": ["https://giscus.app"] };
  const file = cloudflareAssetHeaders({ network, hsts: {} });
  const [all, hashed] = file.split(/(?<=\n)(?=\/)/);
  assert.match(all, /^\/\*\n/);
  for (const { key, value } of securityHeaders({ network, hsts: {} }))
    assert.ok(all.includes(`\n  ${key}: ${value}\n`), key);
  assert.match(all, /frame-src 'self' https:\/\/giscus\.app/);
  assert.doesNotMatch(all, /open-meteo/, "the Worker answers the weather itself");
  assert.match(hashed, /^\/_next\/static\/\*\n  Cache-Control: public, max-age=31536000, immutable\n$/);
  // Cloudflare refuses header lines longer than 2,000 characters.
  for (const line of file.split("\n")) assert.ok(line.length <= 2000, line.slice(0, 40));
});

test("HSTS covers this host alone unless the profile opts in to more", () => {
  const hsts = (settings) =>
    securityHeaders({ hsts: settings }).find((h) => h.key === "Strict-Transport-Security").value;
  assert.equal(hsts(undefined), "max-age=63072000");
  assert.equal(hsts({ maxAge: 300 }), "max-age=300");
  assert.equal(hsts({ maxAge: 0 }), "max-age=0", "0 lets a site take the rule back");
  assert.equal(hsts({ includeSubDomains: true }), "max-age=63072000; includeSubDomains");
  assert.equal(
    hsts({ includeSubDomains: true, preload: true }),
    "max-age=63072000; includeSubDomains; preload",
  );
  // The preload list takes only a year or more over every subdomain.
  for (const settings of [{ preload: true }, { includeSubDomains: true, preload: true, maxAge: 86400 }])
    assert.throws(() => hsts(settings), /preload needs includeSubDomains/, JSON.stringify(settings));
  assert.throws(() => hsts({ maxAge: -1 }), /whole seconds/);
  // Every host gets the profile's choice.
  const opted = { includeSubDomains: true };
  assert.match(cloudflareAssetHeaders({ network: {}, hsts: opted }), /Strict-Transport-Security: max-age=63072000; includeSubDomains\n/);
  const firebase = firebaseConfig("example-site", [], { network: {}, hsts: opted }).hosting.headers[0].headers;
  assert.equal(firebase.find((h) => h.key === "Strict-Transport-Security").value, "max-age=63072000; includeSubDomains");
});

test("the policy refuses a source that is not an exact HTTPS origin", () => {
  for (const source of ["https://*", "https://a.example.com;sandbox", "'unsafe-eval'", "https://a.example.com/x"])
    assert.throws(() => securityHeaders({ network: { "connect-src": [source] } }), /not an exact HTTPS origin/, source);
  assert.doesNotThrow(() => securityHeaders({ network: { "connect-src": ["https://api.example.com:8443"] } }));
});

test("a profile's redirects reach every host in its own form", () => {
  const redirects = [
    { from: "/services/sewing", to: "/sartoria", subpaths: true },
    { from: "/old", to: "/#services" },
  ];
  const routed = target({ ...profile, deployment: { ...profile.deployment, redirects } }, "cloudflare");
  assert.deepEqual(routed.redirects, redirects);
  assert.deepEqual(nextRedirects(redirects), [
    { source: "/services/sewing/:rest*", destination: "/sartoria", permanent: true },
    { source: "/old", destination: "/#services", permanent: true },
  ]);
  // The default language's prefixed addresses move to the unprefixed ones.
  const prefix = `/${languages.languages[0].path}`;
  const languageMoves = [
    { source: prefix, destination: "/", type: 301 },
    { source: `${prefix}/:path*`, destination: "/:path*", type: 301 },
  ];
  const { hosting } = firebaseConfig("example-site", redirects);
  assert.deepEqual(hosting.redirects, [
    { source: "/services/sewing", destination: "/sartoria", type: 301 },
    { source: "/services/sewing/**", destination: "/sartoria", type: 301 },
    { source: "/old", destination: "/#services", type: 301 },
    ...languageMoves,
  ]);
  assert.deepEqual(firebaseConfig("example-site").hosting.redirects, languageMoves);
});

test("a redirect whose destination is itself redirected is refused", () => {
  const looping = { deployment: { redirects: [
    { from: "/zh", to: "/", subpaths: true },
    { from: "/a", to: "/zh/b" },
  ] } };
  assert.throws(() => profileRedirects(looping), /"\/zh\/b" is itself redirected by "\/zh"/);
});

test("Next's hashed build output is cached for good on Firebase", () => {
  const { hosting } = firebaseConfig("example-site");
  const immutable = hosting.headers.find((h) => h.source === "/_next/static/**");
  assert.match(immutable.headers[0].value, /immutable/);
});

test("everything the app answers can be exported for a static host", async () => {
  const fs = await import("node:fs");
  const path = await import("node:path");
  const app = path.resolve(import.meta.dirname, "../src/app");
  // One separator on every system, so files in folders are seen on Windows too.
  const files = fs
    .readdirSync(app, { recursive: true })
    .map((file) => String(file).split(path.sep).join("/"));
  // A live handler is named route.server.ts and is left out of static exports;
  // any other handler or metadata route must be marked static.
  const handlers = files.filter((file) =>
    /(?:^|\/)(?:route\.[jt]sx?|(?:manifest|robots|sitemap)\.[jt]s)$/.test(file),
  );
  assert.ok(
    files.some((file) => file.endsWith("/route.server.ts")),
    "files inside folders are seen",
  );
  assert.ok(handlers.length > 0);
  for (const file of handlers) {
    const source = fs.readFileSync(path.join(app, file), "utf8");
    assert.match(source, /export const dynamic = "force-static"/, `${file} is not marked static`);
  }
});

test("a static export keeps only what the site publishes", async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const { exportableParams, UNPUBLISHED } = await import("../src/lib/static-params.mjs");
  const before = process.env.FOLIO_HOSTING;
  try {
    process.env.FOLIO_HOSTING = "firebase";
    assert.deepEqual(exportableParams([], "slug"), [{ slug: UNPUBLISHED }]);
    assert.deepEqual(exportableParams([{ slug: "a" }], "slug"), [{ slug: "a" }]);
    delete process.env.FOLIO_HOSTING;
    assert.deepEqual(exportableParams([], "slug"), [], "hosts that run the app need none");
  } finally {
    if (before === undefined) delete process.env.FOLIO_HOSTING;
    else process.env.FOLIO_HOSTING = before;
  }
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "folio-export-"));
  try {
    const off = '<script>self.__next_f.push([1,"NEXT_HTTP_ERROR_FALLBACK;404"])</script>';
    const files = {
      [`blogs/${UNPUBLISHED}.html`]: off,
      [`blogs/${UNPUBLISHED}.txt`]: "",
      [`blogs/${UNPUBLISHED}/__next._tree.txt`]: "",
      "blogs/kept.html": "<p>post</p>",
      "demo.html": off,
      "demo.txt": "",
      "demo/__next._tree.txt": "",
      "demo/logo.png": "",
      "gone.html": off,
      "gone/__next._full.txt": "",
      // A language without the blog: its pages and their folders go.
      "it/blogs.html": off,
      "it/blogs/__next._tree.txt": "",
      "it/blogs/tag/ios.html": off,
      "it/blogs/tag/ios/__next._tree.txt": "",
      "it.html": "<p>casa</p>",
      "404.html": "<title>Page Not Found</title>",
      "index.html": "<p>home</p>",
    };
    for (const [file, body] of Object.entries(files)) {
      fs.mkdirSync(path.dirname(path.join(out, file)), { recursive: true });
      fs.writeFileSync(path.join(out, file), body);
    }
    removeUnpublished(out);
    const left = fs.readdirSync(out, { recursive: true }).map((p) => String(p).replaceAll("\\", "/")).sort();
    assert.deepEqual(left, ["404.html", "blogs", "blogs/kept.html", "demo", "demo/logo.png", "index.html", "it.html"]);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});

test("optimised images keep Next's caching on Cloudflare", async () => {
  const { imageConfigDefault } = await import("next/dist/shared/lib/image-config.js");
  assert.equal(
    OPTIMISED_IMAGE_CACHE,
    `public, max-age=${imageConfigDefault.minimumCacheTTL}, must-revalidate`,
    "the same as Next's own optimiser",
  );
  const image = "https://example.com/_next/image?url=%2Fa.jpg&w=640&q=75";
  const bare = new Response("img", { headers: { "Content-Type": "image/webp", Vary: "Accept" } });
  const cached = withImageCaching(image, bare);
  assert.equal(cached.headers.get("Cache-Control"), OPTIMISED_IMAGE_CACHE);
  assert.equal(cached.headers.get("Vary"), "Accept");
  assert.equal(await cached.text(), "img");
  // The adapter's own header (static imports, immutable sources) stays.
  const immutable = new Response("img", { headers: { "Cache-Control": "public, max-age=315360000, immutable" } });
  assert.equal(withImageCaching(image, immutable).headers.get("Cache-Control"), "public, max-age=315360000, immutable");
  // Errors and every other address pass through untouched.
  assert.equal(withImageCaching(image, new Response("bad", { status: 400 })).headers.get("Cache-Control"), null);
  assert.equal(withImageCaching("https://example.com/about", new Response("page")).headers.get("Cache-Control"), null);
});

test("unprefixed addresses are the default language's, its prefixed ones redirect", () => {
  const manifest = { languages: [{ path: "it" }, { path: "en" }, { path: "zh-tw" }] };
  const { afterFiles } = languageRewrites(manifest);
  assert.deepEqual(afterFiles[0], { source: "/", destination: "/it" });
  const pattern = new RegExp(`^/${afterFiles[1].source.slice("/:path(".length, -1)}$`);
  for (const address of ["/products", "/blogs/x", "/english", "/zh"])
    assert.ok(pattern.test(address), `${address} is the default language's`);
  for (const address of ["/en", "/en/products", "/zh-tw/x"])
    assert.ok(!pattern.test(address), `${address} has its own language`);
  assert.equal(afterFiles[1].destination, "/it/:path");
  assert.deepEqual(languageRedirects(manifest), [
    { source: "/it", destination: "/", permanent: true },
    { source: "/it/:path*", destination: "/:path*", permanent: true },
  ]);
  // One language: everything is the default language's.
  assert.equal(languageRewrites({ languages: [{ path: "en" }] }).afterFiles[1].source, "/:path(.*)");
});

test("a static export moves the default language's pages to the root", async () => {
  const fs = await import("node:fs");
  const os = await import("node:os");
  const path = await import("node:path");
  const out = fs.mkdtempSync(path.join(os.tmpdir(), "folio-export-"));
  try {
    const write = (relative, text = relative) => {
      fs.mkdirSync(path.dirname(path.join(out, relative)), { recursive: true });
      fs.writeFileSync(path.join(out, relative), text);
    };
    for (const file of ["en.html", "en.txt", "en/products.html", "en/products/__next.x.txt", "it.html", "it/products.html", "404.html", "sitemap.xml"])
      write(file);
    promoteDefaultLanguage(out, "en");
    const files = fs
      .readdirSync(out, { recursive: true })
      .map((file) => String(file).split(path.sep).join("/"))
      .filter((file) => fs.statSync(path.join(out, file)).isFile())
      .sort();
    assert.deepEqual(files, ["404.html", "index.html", "index.txt", "it.html", "it/products.html", "products.html", "products/__next.x.txt", "sitemap.xml"]);
    assert.equal(fs.readFileSync(path.join(out, "index.html"), "utf8"), "en.html");
    // A page never replaces a file that is already there.
    write("en/sitemap.xml");
    assert.throws(() => promoteDefaultLanguage(out, "en"), /already has sitemap\.xml/);
  } finally {
    fs.rmSync(out, { recursive: true, force: true });
  }
});

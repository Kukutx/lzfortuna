// Build and deploy the site to one of the hosts listed in the profile's
// `deployment` block (docs/DEPLOYMENT.md).
//
//   npm run deploy                     build for the profile's provider
//   npm run deploy -- cloudflare       build for another listed provider
//   npm run deploy -- cloudflare --apply   build, then publish
//
// Without --apply nothing leaves the machine. Each provider builds with its
// own address (its `origin`, else site.origin) for canonical links, the
// sitemap and social cards. Credentials never live in the repository: the
// providers' own CLIs keep them (`wrangler login`, `vercel login`,
// `firebase login`) or read them from the environment in CI
// (CLOUDFLARE_API_TOKEN, VERCEL_TOKEN, GOOGLE_APPLICATION_CREDENTIALS).
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { firebaseRedirects, profileRedirects } from "../src/config/redirects.mjs";
import { firebaseLanguageRedirects } from "../src/config/language-routes.mjs";
import { isPlaceholderPath } from "../src/lib/static-params.mjs";
import { securityHeaders } from "../src/config/security-headers.mjs";
import { WEATHER_ORIGIN } from "../src/lib/weather.mjs";
import { isEntry } from "./entry.mjs";
import { HOST_CLIS, npmCommand } from "./npm-command.mjs";
import { PROFILE_FILE } from "../src/core/profile-files.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
/** The hosts the profile schema accepts, read from the schema itself. */
const PROVIDERS = JSON.parse(
  fs.readFileSync(path.join(root, "site.schema.json"), "utf8"),
).properties.deployment.properties.provider.enum;
/** Workers runtime date and flags the Next adapter needs. */
const CLOUDFLARE_RUNTIME = {
  compatibility_date: "2026-11-01",
  compatibility_flags: ["nodejs_compat", "global_fetch_strictly_public"],
};

function fail(message) {
  console.error(`deploy: ${message}`);
  process.exit(1);
}

/** Runs `npm` or `npx` without a shell (scripts/npm-command.mjs). */
function run(tool, args, env = {}) {
  console.log(`\n> ${[tool, ...args].join(" ")}`);
  const [command, commandArgs] = npmCommand(tool, args);
  const result = spawnSync(command, commandArgs, {
    cwd: root,
    stdio: "inherit",
    env: { ...process.env, ...env },
  });
  if (result.error) fail(`${tool} could not start: ${result.error.message}`);
  if (result.status !== 0)
    fail(`${tool} ${args[0] ?? ""} exited with ${result.status ?? result.signal}`);
}

export function readDeployment(profile) {
  const deployment = profile.deployment;
  if (!deployment) fail("site.json has no `deployment` block (see docs/DEPLOYMENT.md).");
  return deployment;
}

/** The provider to use and its settings, with the address builds use. */
export function target(profile, requested) {
  const deployment = readDeployment(profile);
  const provider = requested ?? deployment.provider;
  if (!PROVIDERS.includes(provider))
    fail(`unknown provider "${provider}"; use one of ${PROVIDERS.join(", ")}.`);
  const settings = deployment.providers[provider];
  if (!settings) fail(`site.json lists no settings for ${provider} under deployment.providers.`);
  return {
    provider,
    settings,
    origin: settings.origin ?? profile.site.origin,
    redirects: profileRedirects(profile),
    weather: profile.features?.weather === true,
  };
}

/** The extra sources enabled plugins add to the policy (content:build). */
function extensionNetwork() {
  return JSON.parse(
    fs.readFileSync(path.join(root, "src/site/security.generated.json"), "utf8"),
  );
}

/** The profile's Strict-Transport-Security settings (content:build). */
function siteHsts() {
  return JSON.parse(
    fs.readFileSync(path.join(root, "src/site/headers.generated.json"), "utf8"),
  ).hsts;
}

/** Workers serve static assets (public files and Next's build output) without
 * running the Worker, so next.config's headers never reach them; the assets
 * folder's `_headers` file gives them the same security headers as pages.
 * Assets are otherwise served with `max-age=0, must-revalidate`; Next's build
 * output is content-hashed, so it is cached for good, as Vercel and Firebase
 * do. The weather is answered by the Worker, so the policy needs no extra
 * source for it. */
export function cloudflareAssetHeaders({
  network = extensionNetwork(),
  hsts = siteHsts(),
} = {}) {
  const block = (pattern, headers) =>
    `${pattern}\n${headers.map(({ key, value }) => `  ${key}: ${value}\n`).join("")}`;
  return [
    block("/*", securityHeaders({ network, hsts })),
    block("/_next/static/*", [
      { key: "Cache-Control", value: "public, max-age=31536000, immutable" },
    ]),
  ].join("");
}

/** Wrangler configuration for the Next adapter, from the profile. */
export function wranglerConfig(settings) {
  return {
    $schema: "node_modules/wrangler/config-schema.json",
    name: settings.worker,
    account_id: settings.accountId,
    // The adapter's Worker (.open-next/worker.js) wrapped to cache optimised images.
    main: "cloudflare-worker.mjs",
    ...CLOUDFLARE_RUNTIME,
    // Keeps function names short in the bundle; on, they break the adapter.
    keep_names: false,
    assets: { directory: ".open-next/assets", binding: "ASSETS" },
    images: { binding: "IMAGES" },
    services: [{ binding: "WORKER_SELF_REFERENCE", service: settings.worker }],
    workers_dev: true,
    preview_urls: false,
    observability: { enabled: true },
  };
}

/** On static hosts the browser fetches the weather itself
 * (src/lib/weather-client.ts), so the policy lets it reach the service when
 * the profile shows the weather. */
export function staticNetwork(network, { weather = false } = {}) {
  if (!weather) return network;
  const connect = network["connect-src"] ?? [];
  return { ...network, "connect-src": [...connect, WEATHER_ORIGIN] };
}

/** Firebase Hosting serving the exported site with the shared headers and
 * the profile's redirects. Next's build output is content-hashed, so it is
 * cached for good; everything else keeps Firebase's default. */
export function firebaseConfig(
  site,
  redirects = [],
  { weather = false, network = extensionNetwork(), hsts = siteHsts() } = {},
) {
  return {
    hosting: {
      site,
      public: "out",
      cleanUrls: true,
      trailingSlash: false,
      redirects: [
        ...firebaseRedirects(redirects),
        ...firebaseLanguageRedirects(languageManifest()),
      ],
      headers: [
        {
          source: "**",
          headers: securityHeaders({
            network: staticNetwork(network, { weather }),
            hsts,
          }),
        },
        {
          source: "/_next/static/**",
          headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
        },
      ],
    },
  };
}

function languageManifest() {
  return JSON.parse(
    fs.readFileSync(path.join(root, "src/site/languages.generated.json"), "utf8"),
  );
}

/** A static export has no rewrites: the default language's pages, exported
 * under its prefix (`out/en.html`, `out/en/products.html`), move to the root
 * so they keep their unprefixed addresses. Returns the files it moved. */
export function promoteDefaultLanguage(out, prefix = languageManifest().languages[0].path) {
  const moved = [];
  const move = (from, to) => {
    if (fs.existsSync(to))
      throw new Error(`The export already has ${path.relative(out, to)}; the default language's page cannot take its place.`);
    fs.mkdirSync(path.dirname(to), { recursive: true });
    fs.renameSync(from, to);
    moved.push(path.relative(out, to));
  };
  for (const extension of [".html", ".txt"]) {
    const home = path.join(out, `${prefix}${extension}`);
    if (fs.existsSync(home)) move(home, path.join(out, `index${extension}`));
  }
  const folder = path.join(out, prefix);
  if (fs.existsSync(folder)) {
    for (const relative of fs.readdirSync(folder, { recursive: true }).map(String)) {
      const from = path.join(folder, relative);
      if (fs.statSync(from).isFile()) move(from, path.join(out, relative));
    }
    fs.rmSync(folder, { recursive: true, force: true });
  }
  return moved;
}

/** Next's mark on a page that rendered notFound(). */
const NOT_FOUND_MARK = "NEXT_HTTP_ERROR_FALLBACK;404";

/** Drops from a static export what the site does not publish, so the host
 * answers those addresses with its real 404: the placeholders of unused
 * dynamic routes (src/lib/static-params.mjs) and every page that rendered as
 * not found (routes the profile turns off, such as the demos). A page's own
 * files go (`x.html`, `x.txt`, `x/__next.*`); files beside them stay.
 * Returns what it removed. */
export function removeUnpublished(out) {
  const files = fs.readdirSync(out, { recursive: true }).map(String);
  const placeholders = files
    .filter((relative) => isPlaceholderPath(relative))
    .sort((a, b) => a.length - b.length)
    .filter(
      (relative, index, all) =>
        !all
          .slice(0, index)
          .some((parent) => relative.startsWith(`${parent}${path.sep}`)),
    );
  const notFound = files
    .filter(
      (relative) => relative.endsWith(".html") && !isPlaceholderPath(relative),
    )
    .filter((relative) =>
      fs
        .readFileSync(path.join(out, relative), "utf8")
        .includes(NOT_FOUND_MARK),
    )
    .flatMap((relative) => {
      const page = relative.slice(0, -".html".length);
      const segments = files.filter(
        (file) =>
          path.dirname(file) === page &&
          path.basename(file).startsWith("__next."),
      );
      return [
        relative,
        ...[`${page}.txt`].filter((file) => files.includes(file)),
        ...segments,
      ];
    });
  const removed = [...placeholders, ...notFound];
  for (const relative of removed)
    fs.rmSync(path.join(out, relative), { recursive: true, force: true });
  // Folders those pages leave empty go too, up through their parents (a
  // language's folder whose pages are all elsewhere, such as `out/it/blogs`).
  for (let relative of new Set(notFound.map((file) => path.dirname(file)))) {
    while (relative !== ".") {
      const folder = path.join(out, relative);
      if (fs.existsSync(folder) && fs.readdirSync(folder).length) break;
      fs.rmSync(folder, { recursive: true, force: true });
      relative = path.dirname(relative);
    }
  }
  return removed;
}

/** The browser asks for a page's prefetch data as one flat file
 * (`x/__next.a.b.__PAGE__.txt`). Next writes folders instead where paths use
 * backslashes (Windows), and a static host then answers 404. Judged by what the
 * export holds, so a Next release that fixes it passes anywhere. */
export function assertFlatSegmentFiles(out) {
  const nested = fs
    .readdirSync(out, { recursive: true, withFileTypes: true })
    .find((entry) => entry.isDirectory() && entry.name.startsWith("__next."));
  if (!nested) return;
  const folder = path.relative(out, path.join(nested.parentPath, nested.name));
  throw new Error(
    `The export wrote prefetch data into a folder (${folder}) instead of one flat file, so browsers would get 404 for it. Build on Linux, or publish with the GitHub Deploy workflow. Nothing was published.`,
  );
}

const steps = {
  cloudflare({ settings, origin }, apply) {
    if (process.platform === "win32")
      console.warn(
        "deploy: the Cloudflare adapter does not support Windows; if the build fails, deploy from CI (docs/DEPLOYMENT.md) or WSL.",
      );
    // At the root: Wrangler resolves the config's paths from its folder.
    const config = path.join(root, "wrangler.generated.json");
    fs.writeFileSync(config, `${JSON.stringify(wranglerConfig(settings), null, 2)}\n`);
    const env = { NEXT_PUBLIC_SITE_ORIGIN: origin, FOLIO_HOSTING: "cloudflare" };
    run("npx", ["opennextjs-cloudflare", "build", "--config", config], env);
    fs.writeFileSync(path.join(root, ".open-next/assets/_headers"), cloudflareAssetHeaders());
    if (apply) run("npx", ["opennextjs-cloudflare", "deploy", "--config", config], env);
    else console.log(`\nBuilt for Cloudflare (${settings.worker}). Add --apply to publish.`);
  },
  vercel({ settings, origin }, apply) {
    // Vercel builds from Git; a manual deployment builds here and uploads.
    const env = { NEXT_PUBLIC_SITE_ORIGIN: origin, FOLIO_HOSTING: "vercel" };
    if (!apply) {
      run("npm", ["run", "build"], env);
      console.log("\nBuilt for Vercel. Pushes deploy through its Git integration; --apply deploys from here.");
      return;
    }
    // The upload is built on Vercel, which sees only what is passed here.
    const project = settings.project ? ["--project", settings.project] : [];
    const buildEnv = Object.entries(env).flatMap(([key, value]) => [
      "--build-env",
      `${key}=${value}`,
    ]);
    run("npx", ["--yes", HOST_CLIS.vercel, "deploy", "--prod", ...project, ...buildEnv], env);
  },
  firebase({ settings, origin, redirects, weather }, apply) {
    // Firebase's free plan serves static files: the site is exported as such.
    const env = {
      NEXT_PUBLIC_SITE_ORIGIN: origin,
      NEXT_PUBLIC_WEATHER_DIRECT: "1",
      FOLIO_HOSTING: "firebase",
    };
    run("npm", ["run", "build"], env);
    assertFlatSegmentFiles(path.join(root, "out"));
    removeUnpublished(path.join(root, "out"));
    promoteDefaultLanguage(path.join(root, "out"));
    const site = settings.site ?? settings.projectId;
    fs.writeFileSync(
      path.join(root, "firebase.generated.json"),
      `${JSON.stringify(firebaseConfig(site, redirects, { weather }), null, 2)}\n`,
    );
    if (apply)
      run("npx", ["--yes", HOST_CLIS.firebase, "deploy", "--only", "hosting", "--project", settings.projectId, "--config", "firebase.generated.json"], env);
    else console.log(`\nExported for Firebase (${site}). Add --apply to publish.`);
  },
};

if (isEntry(import.meta)) {
  const args = process.argv.slice(2);
  const apply = args.includes("--apply");
  const requested = args.find((arg) => !arg.startsWith("--"));
  const profile = JSON.parse(fs.readFileSync(path.join(root, PROFILE_FILE), "utf8"));
  const chosen = target(profile, requested);
  console.log(`Deploying to ${chosen.provider} as ${chosen.origin}${apply ? "" : " (build only)"}.`);
  steps[chosen.provider](chosen, apply);
}

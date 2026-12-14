// Every template in the catalog, built for production with the demo profile
// and checked in a browser.
//
//   npm run qa:templates [-- --template=<id>[,<id>...]] [--keep]
//
// The site under test renders one template; a template no profile selects is
// otherwise never built, so a broken build or page would reach an author
// first. Each template is staged in its preview sandbox (scripts/
// template-preview.mjs) with the demo profile, its sample when it has one and
// a sample Markdown article, built with `next build` and served with
// `next start`. Every page it publishes (home, writing, a tag, the article
// and its own pages) must answer 200 and a missing address 404; at 360, 390,
// 768 and 1440 pixels no page may scroll sideways or log an error; axe-core
// must find no serious or critical WCAG 2.2 A/AA violation at 390 and 1440 in
// light and dark color schemes; and with JavaScript off the text must be
// readable as the server sent it. Demo-only routes are the demo's own pages,
// not the template's, and are left out.
//
// --keep (or QA_KEEP_SANDBOX=1) leaves each built sandbox in place and prints
// its path; `npm run preview:template -- --clean <id>` removes it later.
import fs from "node:fs/promises";
import { readFileSync } from "node:fs";
import net from "node:net";
import path from "node:path";
import process from "node:process";
import { spawn, spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { loadCatalog } from "../src/core/extensions.mjs";
import { prepareContent, publishContent } from "../scripts/content-build.mjs";
import {
  LOCK,
  prepareSandbox,
  removeSandbox,
} from "../scripts/template-preview.mjs";
import { resolveChromePath } from "./chrome.mjs";
import { installServiceFixtures } from "./service-fixtures.mjs";
import { PROFILE_FILE } from "../src/core/profile-files.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
// A sandbox has no Git or deployment identity of its own; see
// template-samples.mjs, which clears the same variables.
for (const name of [
  "BOUNDARY_TARGET",
  "BOUNDARY_SHARED_BASE",
  "GITHUB_BASE_REF",
  "GITHUB_REF_NAME",
  "VERCEL_GIT_COMMIT_REF",
  "VERCEL",
])
  delete process.env[name];

const args = process.argv.slice(2);
const wanted = args
  .filter((arg) => arg.startsWith("--template="))
  .flatMap((arg) => arg.slice("--template=".length).split(","))
  .filter(Boolean);
const unknownFlags = args.filter(
  (arg) => !arg.startsWith("--template=") && arg !== "--keep",
);
if (unknownFlags.length) {
  console.error(
    `Unknown argument: ${unknownFlags.join(" ")}\nUsage: npm run qa:templates [-- --template=<id>[,<id>...]] [--keep]`,
  );
  process.exit(2);
}
const keepSandbox =
  args.includes("--keep") || process.env.QA_KEEP_SANDBOX === "1";
const keepScreenshots = process.env.KEEP_QA_SCREENSHOTS === "1";
const screens = path.join(root, "qa/screens/template-smoke");
const reportPath = path.join(root, "qa/template-smoke-report.json");

const catalog = loadCatalog(root).templates;
const unknown = wanted.filter(
  (id) => !catalog.some((template) => template.id === id),
);
if (unknown.length) {
  console.error(
    `No template ${unknown.join(", ")}. The catalog has: ${catalog.map((template) => template.id).join(", ")}.`,
  );
  process.exit(2);
}
const templates = catalog.filter(
  (template) => !wanted.length || wanted.includes(template.id),
);

/** The widths of the responsive contract; axe runs where `axe` is set. */
const VIEWS = [
  { width: 360, scheme: "light" },
  { width: 390, scheme: "light", axe: true },
  { width: 390, scheme: "dark", axe: true },
  { width: 768, scheme: "light" },
  { width: 1440, scheme: "light", axe: true },
  { width: 1440, scheme: "dark", axe: true },
];
const AXE_TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"];
const BLOCKING_IMPACTS = new Set(["serious", "critical"]);
const MISSING_PATH = "/folioweave-smoke-missing-page";
const axeSource = readFileSync(
  createRequire(import.meta.url).resolve("axe-core/axe.min.js"),
  "utf8",
);
const nextBin = path.join(root, "node_modules/next/dist/bin/next");

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.unref();
    server.on("error", reject);
    server.listen(0, "127.0.0.1", () => {
      const { port } = server.address();
      server.close((error) => (error ? reject(error) : resolve(port)));
    });
  });
}

/** Runs a command to completion; the error carries the end of its output. */
function run(command, commandArgs, cwd) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, commandArgs, {
      cwd,
      env: { ...process.env, NEXT_TELEMETRY_DISABLED: "1" },
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    });
    let output = "";
    const collect = (chunk) => {
      output = (output + chunk).slice(-8000);
    };
    child.stdout.on("data", collect);
    child.stderr.on("data", collect);
    child.once("error", reject);
    child.once("exit", (code) =>
      code === 0
        ? resolve(output)
        : reject(
            new Error(
              `${path.basename(commandArgs[0])} ${commandArgs[1]} failed (${code}):\n${output.slice(-3000)}`,
            ),
          ),
    );
  });
}

function stopTree(child) {
  if (!child?.pid || child.exitCode !== null) return Promise.resolve();
  const exited = new Promise((resolve) => child.once("exit", resolve));
  if (process.platform === "win32")
    spawnSync("taskkill", ["/PID", String(child.pid), "/T", "/F"], {
      stdio: "ignore",
    });
  else child.kill("SIGTERM");
  return exited;
}

/** The template's sandbox with a sample article of its own: the content
 * directory becomes a copy, so nothing is written to the repository's. */
async function stage(template) {
  const sample = path.join(root, "src/templates", template.id, "sample.json");
  const hasSample = Boolean(await fs.stat(sample).catch(() => null));
  const directory = await prepareSandbox({
    template: template.id,
    profile: "demo",
    merges: hasSample ? [sample] : [],
  });
  await fs.writeFile(
    path.join(directory, LOCK),
    JSON.stringify({ pid: process.pid }),
  );
  const content = path.join(directory, "content");
  await fs.unlink(content);
  await fs.cp(path.join(root, "content"), content, { recursive: true });
  await fs.copyFile(
    path.join(root, "qa/fixtures/smoke-article.md"),
    path.join(content, "blogs/smoke-article.md"),
  );
  await publishContent(await prepareContent(directory), directory);
  return directory;
}

async function serve(directory) {
  const port = await freePort();
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(
    process.execPath,
    [nextBin, "start", "--hostname", "127.0.0.1", "--port", String(port)],
    {
      cwd: directory,
      env: { ...process.env, NODE_ENV: "production" },
      windowsHide: true,
      stdio: ["ignore", "pipe", "pipe"],
    },
  );
  let output = "";
  const collect = (chunk) => {
    output = (output + chunk).slice(-6000);
  };
  server.stdout.on("data", collect);
  server.stderr.on("data", collect);
  for (let attempt = 0; attempt < 60; attempt++) {
    if (server.exitCode !== null)
      throw new Error(`The server stopped:\n${output}`);
    const response = await fetch(base, {
      signal: AbortSignal.timeout(2000),
    }).catch(() => null);
    if (response) return { base, server };
    await new Promise((resolve) => setTimeout(resolve, 500));
  }
  await stopTree(server);
  throw new Error(`The server did not answer:\n${output}`);
}

/** What the template publishes, from its own sitemap: home, writing, one tag
 * page, one article and every other page that is not the demo's own. */
async function routesOf(base, directory, skipped) {
  const sitemap = await (await fetch(`${base}/sitemap.xml`)).text();
  const demoOnly = new Set(
    JSON.parse(
      await fs.readFile(path.join(directory, "src/site/routes.json"), "utf8"),
    )
      .filter((route) => route.demoOnly)
      .map((route) => route.path),
  );
  const paths = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map((match) => new URL(match[1]).pathname)
    .filter((route) => !demoOnly.has(decodeURI(route)));
  const tag = paths.find((route) => route.startsWith("/blogs/tag/"));
  const article = paths.find(
    (route) => /^\/blogs\/[^/]+$/.test(route) && route !== "/blogs/tag",
  );
  if (!tag) skipped.push("tag page: the profile publishes no tagged article");
  if (!article)
    skipped.push("article: the profile publishes no Markdown article");
  return [
    "/",
    ...paths.filter((route) => route === "/blogs"),
    ...(tag ? [tag] : []),
    ...(article ? [article] : []),
    ...paths.filter((route) => route !== "/" && !route.startsWith("/blogs")),
  ];
}

/** Scroll the whole page once, so lazy media and reveals settle as a reader
 * would leave them, then return to the top. */
async function readThrough(page) {
  await page.evaluate(async () => {
    const step = Math.max(200, window.innerHeight * 0.8);
    for (let y = 0; y < document.documentElement.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(300);
}

/** How far the page scrolls sideways, and the elements that reach past it. */
function overflow(page) {
  return page.evaluate(() => {
    const width = document.documentElement.clientWidth;
    const excess = document.documentElement.scrollWidth - width;
    if (excess <= 0) return null;
    const describe = (element) =>
      element.tagName.toLowerCase() +
      (element.id ? `#${element.id}` : "") +
      [...element.classList]
        .slice(0, 2)
        .map((name) => `.${name}`)
        .join("");
    const offenders = [...document.body.querySelectorAll("*")]
      .filter((element) => {
        const box = element.getBoundingClientRect();
        return box.width > 0 && box.right > width + 1;
      })
      // The outermost elements that overflow say where to look.
      .filter(
        (element, _index, all) =>
          !all.some((other) => other !== element && other.contains(element)),
      )
      .slice(0, 3)
      .map(describe);
    return { excess, offenders };
  });
}

async function axeViolations(page) {
  await page.evaluate(axeSource);
  return page.evaluate(async (tags) => {
    const result = await window.axe.run(document, {
      runOnly: { type: "tag", values: [...tags, "best-practice"] },
      // WCAG 2.5.3, label in name: still marked experimental in axe-core.
      rules: { "label-content-name-mismatch": { enabled: true } },
      resultTypes: ["violations"],
    });
    return result.violations.map((violation) => ({
      id: violation.id,
      impact: violation.impact,
      help: violation.help,
      wcag: violation.tags.some((tag) => tags.includes(tag)),
      nodes: violation.nodes.map((node) => ({
        target: node.target.join(" "),
        summary: (node.failureSummary ?? "")
          .split("\n")
          .slice(1)
          .join(" ")
          .trim()
          .slice(0, 220),
      })),
    }));
  }, AXE_TAGS);
}

/** With scripts off and the CSS openings finished, the share of the page's
 * text a reader can see: hidden text waiting for hydration counts as unread. */
function readableText(page) {
  return page.evaluate(() => {
    const scope = document.querySelector("main") ?? document.body;
    const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
    let total = 0;
    let visible = 0;
    const hidden = [];
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const text = node.textContent.trim();
      const element = node.parentElement;
      if (!text || !element || element.closest("script, style, noscript"))
        continue;
      if (element.closest("[aria-hidden='true'], .sr-only, [hidden]")) continue;
      const box = element.getBoundingClientRect();
      if (box.width === 0 && box.height === 0) continue;
      let opacity = 1;
      let shown = true;
      for (let at = element; at; at = at.parentElement) {
        const style = getComputedStyle(at);
        opacity *= Number(style.opacity);
        if (style.visibility === "hidden" || style.display === "none")
          shown = false;
      }
      total += text.length;
      if (shown && opacity > 0.1) visible += text.length;
      else if (hidden.length < 3)
        hidden.push(
          `${element.tagName.toLowerCase()}${element.className && typeof element.className === "string" ? "." + element.className.split(" ")[0] : ""} "${text.slice(0, 40)}"`,
        );
    }
    return {
      main: Boolean(document.querySelector("main")),
      total,
      share: total ? visible / total : 0,
      hidden,
    };
  });
}

const fileOf = (id, view, route) =>
  path.join(
    screens,
    `${id}-${view}-${route}`.replace(/[^a-z0-9]+/gi, "_") + ".png",
  );

/** Findings grouped by what is wrong, with every view and page it was seen
 * at: one cause reads as one entry however many views repeat it. */
function findings() {
  const groups = new Map();
  return {
    add(problem, detail, view, route) {
      const group = groups.get(problem) ?? {
        problem,
        detail,
        views: new Set(),
        routes: new Set(),
      };
      if (view) group.views.add(view);
      if (route) group.routes.add(route);
      groups.set(problem, group);
    },
    list: () =>
      [...groups.values()].map((group) => ({
        ...group,
        views: [...group.views],
        routes: [...group.routes],
      })),
  };
}

async function check(template, base, directory, browser) {
  const skipped = [];
  const failures = findings();
  const warnings = findings();
  const profile = JSON.parse(
    await fs.readFile(path.join(directory, PROFILE_FILE), "utf8"),
  );
  const routes = await routesOf(base, directory, skipped);

  for (const route of routes) {
    const response = await fetch(base + route, { redirect: "manual" });
    if (response.status !== 200)
      failures.add(`HTTP ${route} answered ${response.status}, not 200`, "");
  }
  const missing = await fetch(base + MISSING_PATH, { redirect: "manual" });
  if (missing.status !== 404)
    failures.add(
      `HTTP ${MISSING_PATH} answered ${missing.status}, not 404`,
      "",
    );

  for (const view of VIEWS) {
    const mobile = view.width < 768;
    const name = `${view.width}/${view.scheme}`;
    const context = await browser.newContext({
      viewport: { width: view.width, height: mobile ? 800 : 900 },
      colorScheme: view.scheme,
      reducedMotion: "reduce",
      isMobile: mobile,
      hasTouch: mobile,
    });
    await installServiceFixtures(context, profile, base);
    const page = await context.newPage();
    let errors = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    page.on("pageerror", (error) => errors.push(`uncaught ${error.message}`));
    for (const route of [...routes, MISSING_PATH]) {
      errors = [];
      await page.goto(base + route, { waitUntil: "load", timeout: 60_000 });
      await page
        .waitForLoadState("networkidle", { timeout: 10_000 })
        .catch(() => {});
      await readThrough(page);
      let failed = false;
      // The missing page's own document is the one expected 404.
      const unexpected = errors.filter(
        (text) =>
          !(
            route === MISSING_PATH &&
            /Failed to load resource: .*404/.test(text)
          ),
      );
      for (const text of new Set(unexpected)) {
        failures.add(`console error: ${text.slice(0, 200)}`, "", name, route);
        failed = true;
      }
      const wide = await overflow(page);
      if (wide) {
        failures.add(
          `sideways scrolling from ${wide.offenders.join(", ") || "an unknown element"}`,
          `${wide.excess}px wider than the viewport`,
          name,
          route,
        );
        failed = true;
      }
      if (view.axe) {
        for (const violation of await axeViolations(page)) {
          const first = violation.nodes[0];
          const problem = `axe ${violation.impact} ${violation.id}: ${first?.target ?? "the page"}`;
          const detail = first?.summary || violation.help;
          // Best-practice findings are reported, never blocking.
          if (violation.wcag && BLOCKING_IMPACTS.has(violation.impact)) {
            failures.add(problem, detail, name, route);
            failed = true;
          } else warnings.add(problem, detail, name, route);
        }
      }
      if (failed || keepScreenshots) {
        await fs.mkdir(screens, { recursive: true });
        await page.screenshot({
          path: fileOf(template.id, name, route),
          fullPage: true,
        });
      }
    }
    await context.close();
  }

  // Server HTML alone, with the CSS openings left to run to their end.
  const still = await browser.newContext({
    viewport: { width: 390, height: 800 },
    javaScriptEnabled: false,
    isMobile: true,
  });
  const page = await still.newPage();
  for (const route of routes) {
    await page.goto(base + route, { waitUntil: "load", timeout: 60_000 });
    await page.waitForTimeout(2500);
    const text = await readableText(page);
    if (!text.main) warnings.add("no <main> landmark", "", "no-script", route);
    if (text.share < 0.8)
      failures.add(
        "text hidden without JavaScript",
        `${Math.round(text.share * 100)}% of ${text.total} characters visible, e.g. ${text.hidden.join("; ")}`,
        "no-script",
        route,
      );
  }
  await still.close();
  return {
    id: template.id,
    routes,
    skipped,
    failures: failures.list(),
    warnings: warnings.list(),
  };
}

async function smoke(template, browser) {
  const started = Date.now();
  let directory;
  let server;
  try {
    console.log(`\n${template.id}: staging the demo profile…`);
    directory = await stage(template);
    console.log(`${template.id}: building for production…`);
    await run(process.execPath, [nextBin, "build"], directory);
    const served = await serve(directory);
    server = served.server;
    console.log(`${template.id}: checking ${served.base}`);
    return await check(template, served.base, directory, browser);
  } catch (error) {
    return {
      id: template.id,
      routes: [],
      failures: [
        {
          problem: "setup failed",
          detail: error.message,
          views: [],
          routes: [],
        },
      ],
      warnings: [],
      skipped: [],
    };
  } finally {
    await stopTree(server);
    if (directory && !keepSandbox)
      await removeSandbox(directory).catch((error) =>
        console.error(`${template.id}: ${error.message}`),
      );
    else if (directory) {
      await fs.rm(path.join(directory, LOCK), { force: true });
      console.log(`${template.id}: kept ${directory}`);
    }
    console.log(
      `${template.id}: ${Math.round((Date.now() - started) / 1000)}s`,
    );
  }
}

await fs.rm(screens, { recursive: true, force: true });
const browser = await chromium.launch({
  executablePath: resolveChromePath(),
  headless: true,
});
const results = [];
try {
  for (const template of templates)
    results.push(await smoke(template, browser));
} finally {
  await browser.close();
}
await fs.writeFile(reportPath, JSON.stringify(results, null, 2) + "\n");

console.log("\nTemplate smoke summary");
for (const result of results) {
  for (const reason of result.skipped)
    console.log(`SKIP ${result.id} ${reason}`);
  if (result.warnings.length)
    console.log(
      `WARN ${result.id}: ${result.warnings.length} moderate or minor finding(s), listed in ${path.relative(root, reportPath)}`,
    );
  if (result.failures.length) {
    console.log(`FAIL ${result.id}: ${result.failures.length} problem(s)`);
    for (const failure of result.failures) {
      console.log(`  ${failure.problem}`);
      if (failure.detail) console.log(`      ${failure.detail}`);
      if (failure.views.length || failure.routes.length)
        console.log(
          `      at ${failure.views.join(", ") || "-"} on ${failure.routes.join(", ") || "-"}`,
        );
    }
  } else
    console.log(
      `PASS ${result.id}: ${result.routes.length} pages at ${VIEWS.length} views and without JavaScript`,
    );
}
const failed = results.filter((result) => result.failures.length);
if (failed.length) {
  console.error(
    `\nTemplate smoke failed for ${failed.map((result) => result.id).join(", ")}; screenshots of the failing views are in ${path.relative(root, screens)}.`,
  );
  process.exitCode = 1;
} else if (!keepScreenshots)
  await fs.rm(screens, { recursive: true, force: true });

// FolioWeave Studio: the template and plugin CLI as a local web page.
//
//   npm run studio [-- --port <n>]
//
// Lists the templates as a gallery (personal sites and stores), opens a live
// preview of the author's own content in any of them (in a disposable sandbox;
// see template-preview.mjs), switches the template and turns plugins on and
// off through the same validated profile update the CLI uses. It listens on
// 127.0.0.1 only, and every change needs this run's token and same-origin
// request, so other sites in the browser cannot drive it.
import { createHash, randomBytes } from "node:crypto";
import fs from "node:fs/promises";
import http from "node:http";
import path from "node:path";
import process from "node:process";
import {
  implementationRoot as root,
  loadCatalog,
  missingProfileBlocks,
} from "../src/core/extensions.mjs";
import {
  editableBlocks,
  readableError,
  replaceBlock,
  updateProfile,
} from "./profile-edit.mjs";
import { startPreview } from "./template-preview.mjs";
import {
  fillFromSample,
  readTemplateSample,
  templateSamplePath,
} from "./template-sample.mjs";
import { PROFILE_FILE } from "../src/core/profile-files.mjs";

const usage = "Usage: npm run studio [-- --port <n>]";
const argv = process.argv.slice(2);
if (argv.includes("--help") || argv.includes("-h")) {
  console.log(
    `${usage}\n\nOpens FolioWeave Studio on 127.0.0.1 (port 4100 by default): the template gallery, live previews with your content, and the plugin switches.`,
  );
  process.exit(0);
}
const portArgument = argv.indexOf("--port");
const port = portArgument >= 0 ? Number(argv[portArgument + 1]) : 4100;
const unknown = argv.filter(
  (arg, index) =>
    !(
      portArgument >= 0 &&
      (index === portArgument || index === portArgument + 1)
    ),
);
if (
  unknown.length ||
  (portArgument >= 0 && argv[portArgument + 1] === undefined) ||
  !Number.isInteger(port) ||
  port < 1 ||
  port > 65535
) {
  console.error(
    unknown.length
      ? `Unknown argument: ${unknown.join(" ")}\n${usage}`
      : `--port needs a port number from 1 to 65535.\n${usage}`,
  );
  process.exit(2);
}
const token = randomBytes(24).toString("hex");
const assets = path.join(root, "scripts/studio");
const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
};

/** One preview at a time: each is a full development server. */
let preview = null;
let previewError = null;
/** Preview starts and stops run one after another, so two quick requests
 * (two tabs) never leave a server running that nothing will stop. */
let previewWork = Promise.resolve();
function exclusive(task) {
  const done = previewWork.then(task);
  previewWork = done.catch(() => {});
  return done;
}
async function stopPreview() {
  await preview?.stop();
  preview = null;
  previewError = null;
}

async function readProfile() {
  return JSON.parse(await fs.readFile(path.join(root, PROFILE_FILE), "utf8"));
}

async function state() {
  const profile = await readProfile();
  const catalog = loadCatalog(root);
  const current = profile.template?.id ?? "classic";
  const templates = await Promise.all(
    catalog.templates.map(async (template) => ({
      id: template.id,
      name: template.name,
      description: template.description,
      translations: template.translations ?? {},
      category: template.category ?? "personal",
      current: template.id === current,
      preview: template.preview ? `/template-preview/${template.id}` : null,
      missing: missingProfileBlocks(profile, template),
      sample: readTemplateSample(root, template.id) !== null,
    })),
  );
  return {
    templates,
    plugins: catalog.plugins.map((plugin) => ({
      id: plugin.id,
      name: plugin.name,
      description: plugin.description,
      translations: plugin.translations ?? {},
      enabled: Boolean(profile.plugins?.[plugin.id]?.enabled),
      page: plugin.page ? `/tools/${plugin.page.path}` : null,
    })),
    preview: preview
      ? { template: preview.template, url: preview.url, ready: preview.isReady }
      : null,
    previewError,
  };
}

async function useTemplate(id, { withSample }) {
  const catalog = loadCatalog(root);
  const template = catalog.templates.find((item) => item.id === id);
  if (!template) throw new Error(`Unknown template: ${id}`);
  const sample = withSample ? readTemplateSample(root, id) : null;
  await updateProfile(root, (candidate) => {
    const profile = fillFromSample(candidate, sample, id);
    profile.template = { id, settings: profile.template?.settings ?? {} };
    const missing = missingProfileBlocks(profile, template);
    if (missing.length)
      throw new Error(
        `${template.name} needs ${missing.join(", ")} in site.json.`,
      );
    return profile;
  });
}

async function setPlugin(id, enabled) {
  const catalog = loadCatalog(root);
  if (!catalog.plugins.some((plugin) => plugin.id === id))
    throw new Error(`Unknown plugin: ${id}`);
  await updateProfile(root, (candidate) => {
    candidate.plugins ??= {};
    candidate.plugins[id] = { ...candidate.plugins[id], enabled };
    return candidate;
  });
}

const digest = (source) => createHash("sha256").update(source).digest("hex");

/** The editable blocks with the version of the file they were read from. */
async function content() {
  const source = await fs.readFile(path.join(root, PROFILE_FILE), "utf8");
  const profile = JSON.parse(source);
  return {
    version: digest(source),
    blocks: editableBlocks(profile).map((key) => ({
      key,
      value: profile[key],
    })),
  };
}

/** Save one block only if the file is still the one the editor loaded. */
async function saveBlock(key, { value, remove = false, version }) {
  const source = await fs.readFile(path.join(root, PROFILE_FILE), "utf8");
  if (version !== digest(source))
    throw new Error(
      "site.json changed since this page loaded it. Reload to edit the current file.",
    );
  try {
    await updateProfile(
      root,
      (candidate) => replaceBlock(candidate, key, value, { remove }),
      { expectedSource: source },
    );
  } catch (error) {
    throw new Error(readableError(error.message));
  }
}

async function openPreview(id) {
  const catalog = loadCatalog(root);
  const template = catalog.templates.find((item) => item.id === id);
  if (!template) throw new Error(`Unknown template: ${id}`);
  await stopPreview();
  // The author's content wins; the template's sample only fills what it needs.
  const fills = readTemplateSample(root, id)
    ? [templateSamplePath(root, id)]
    : [];
  const started = await startPreview({ template: id, fills, quiet: true });
  preview = Object.assign(started, { isReady: false });
  started.ready
    .then(() => {
      if (preview === started) preview.isReady = true;
    })
    .catch((error) => {
      if (preview === started) previewError = error.message;
    });
}

function send(response, status, body, type = "application/json") {
  response.writeHead(status, {
    "Content-Type": type,
    "Cache-Control": "no-store",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "no-referrer",
    "Content-Security-Policy":
      "default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; frame-ancestors 'none'",
  });
  response.end(
    typeof body === "string" || Buffer.isBuffer(body)
      ? body
      : JSON.stringify(body),
  );
}

async function readBody(request, limit = 10_000) {
  let text = "";
  for await (const chunk of request) {
    text += chunk;
    if (text.length > limit) throw new Error("Request too large");
  }
  return text ? JSON.parse(text) : {};
}

const origin = `http://127.0.0.1:${port}`;
const server = http.createServer(async (request, response) => {
  try {
    // Only this origin, by this name: blocks DNS rebinding.
    const host = request.headers.host;
    if (host !== `127.0.0.1:${port}` && host !== `localhost:${port}`)
      return send(response, 421, { error: "Wrong host" });
    const url = new URL(request.url, `http://${host}`);
    if (request.method === "GET") {
      if (url.pathname === "/")
        return send(
          response,
          200,
          (await fs.readFile(path.join(assets, "index.html"), "utf8")).replace(
            "__STUDIO_TOKEN__",
            token,
          ),
          types[".html"],
        );
      if (/^\/(studio\.css|studio\.js)$/.test(url.pathname))
        return send(
          response,
          200,
          await fs.readFile(path.join(assets, url.pathname.slice(1))),
          types[path.extname(url.pathname)],
        );
      const image = url.pathname.match(
        /^\/template-preview\/([a-z][a-z0-9-]*)$/,
      );
      if (image) {
        const template = loadCatalog(root).templates.find(
          (item) => item.id === image[1],
        );
        if (!template?.preview)
          return send(response, 404, { error: "No preview" });
        return send(
          response,
          200,
          await fs.readFile(
            path.join(root, "src/templates", template.id, template.preview),
          ),
          types[path.extname(template.preview)],
        );
      }
      if (url.pathname === "/api/state")
        return send(response, 200, await state());
      if (url.pathname === "/api/content")
        return send(response, 200, await content());
      return send(response, 404, { error: "Not found" });
    }
    if (request.method !== "POST")
      return send(response, 405, { error: "Method not allowed" });
    if (
      request.headers.origin !== `http://${host}` ||
      request.headers["x-studio-token"] !== token
    )
      return send(response, 403, { error: "Forbidden" });
    const block = url.pathname.match(
      /^\/api\/content\/([A-Za-z][A-Za-z0-9]*)$/,
    );
    if (block) {
      // A whole block, such as projects, can be far larger than an action.
      await saveBlock(block[1], await readBody(request, 1_000_000));
      return send(response, 200, await content());
    }
    const body = await readBody(request);
    if (url.pathname === "/api/preview/stop") {
      await exclusive(stopPreview);
      return send(response, 200, await state());
    }
    const action = url.pathname.match(
      /^\/api\/(template|plugin)\/([a-z][a-z0-9-]*)\/(use|preview|enable|disable)$/,
    );
    if (!action) return send(response, 404, { error: "Not found" });
    const [, kind, id, verb] = action;
    if (kind === "template" && verb === "use")
      await useTemplate(id, { withSample: body.withSample === true });
    else if (kind === "template" && verb === "preview")
      await exclusive(() => openPreview(id));
    else if (kind === "plugin" && (verb === "enable" || verb === "disable"))
      await setPlugin(id, verb === "enable");
    else return send(response, 404, { error: "Not found" });
    return send(response, 200, await state());
  } catch (error) {
    return send(response, 400, { error: error.message });
  }
});

server.on("error", (error) => {
  console.error(
    error.code === "EADDRINUSE"
      ? `Port ${port} is already in use (another Studio?). Choose another: npm run studio -- --port ${port + 1}`
      : `Studio could not start: ${error.message}`,
  );
  process.exit(1);
});
server.listen(port, "127.0.0.1", () => {
  console.log(
    `FolioWeave Studio: ${origin}\nContent edits reach a running npm run dev on their own; a new template or plugin needs a restart.\nStop with Ctrl+C.`,
  );
});

const shutdown = async () => {
  server.close();
  await exclusive(stopPreview).catch(() => {});
  process.exit(0);
};
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import { qaTempRoot } from "./temp-directory.mjs";
import path from "node:path";
import {
  hasPublicationGuard,
  pageRoute,
  validateRouteContract,
} from "../scripts/route-contract.mjs";

const source = (body) =>
  `import { requirePublishedRoute } from "@/site/route-guard"; export default async function Page() { ${body} }`;
test("guard must be the unconditional first statement, with the correct import and path", () => {
  assert.equal(
    hasPublicationGuard(
      source('await requirePublishedRoute("/demo"); return null;'),
      "/demo",
    ),
    true,
  );
  for (const body of [
    '// await requirePublishedRoute("/demo");\nreturn null;',
    'if (false) await requirePublishedRoute("/demo");',
    'return null; await requirePublishedRoute("/demo");',
    'await requirePublishedRoute("/other");',
    // The guard reads the page's language; without await it decides nothing.
    'requirePublishedRoute("/demo"); return null;',
  ])
    assert.equal(hasPublicationGuard(source(body), "/demo"), false);
  assert.equal(
    hasPublicationGuard(
      source('await requirePublishedRoute("/demo");').replace(
        "@/site/route-guard",
        "./fake",
      ),
      "/demo",
    ),
    false,
  );
});
test("route groups normalize, private folders are excluded, unsupported public conventions fail closed", () => {
  assert.equal(pageRoute("[language]/(site)/demo/page.tsx"), "/demo");
  assert.equal(pageRoute("[language]/page.tsx"), "/");
  assert.equal(pageRoute("[language]/_internal/demo/page.tsx"), null);
  assert.throws(
    () => pageRoute("[language]/@modal/(.)demo/page.tsx"),
    /explicit publication policy/,
  );
  // Every page is served in each language, so it lives under the segment.
  assert.throws(() => pageRoute("demo/page.tsx"), /src\/app\/\[language\]/);
});
test("bidirectional contract rejects missing registration, guard, page, and custom blog registration", async (t) => {
  const root = await fs.mkdtemp(path.join(qaTempRoot, "folioweave-routes-"));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const write = async (
    name,
    text = "export default function Page() { return null; }",
  ) => {
    const file = path.join(root, "src/app/[language]", name, "page.tsx");
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, text);
  };
  for (const route of [
    "",
    "blogs",
    "blogs/[slug]",
    "blogs/tag/[tag]",
    "tools/[tool]",
    "[page]",
  ])
    await write(route);
  await validateRouteContract(root, [], []);
  await assert.rejects(
    validateRouteContract(root, [], [{ slug: "forgotten" }]),
    /Custom blog/,
  );
  await assert.rejects(
    validateRouteContract(root, [{ path: "/missing" }], []),
    /page missing/,
  );
  await assert.rejects(
    validateRouteContract(root, [{ path: "/extra", demoOnly: true }], []),
    /Invalid route registration/,
  );
  await write("(site)/extra");
  await assert.rejects(validateRouteContract(root, [], []), /Unclassified/);
  const routes = [{ path: "/extra" }];
  await assert.rejects(validateRouteContract(root, routes, []), /must begin/);
  await write(
    "(site)/extra",
    source('await requirePublishedRoute("/extra"); return null;'),
  );
  await validateRouteContract(root, routes, []);
  await assert.rejects(
    validateRouteContract(root, [...routes, { path: "/blogs" }], []),
    /reserved/,
  );
  // A .server.ts page would exist only where a server runs.
  const live = path.join(root, "src/app/live/page.server.ts");
  await fs.mkdir(path.dirname(live), { recursive: true });
  await fs.writeFile(live, "export default function Page() { return null; }");
  await assert.rejects(
    validateRouteContract(root, routes, []),
    /cannot be a \.server\.ts file/,
  );
});

// extension-imports: keep (the old import paths are the codemod's test input).
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import points from "../src/core/extension-points.json" with { type: "json" };
import {
  API_VERSION,
  OLDEST_API_VERSION,
  deprecationWarnings,
  extensionWarnings,
  loadCatalog,
  validateDeprecations,
} from "../src/core/extensions.mjs";
import {
  RECORD,
  extensionSurface,
  removedExports,
  surfaceDifferences,
  unscheduledRemovals,
} from "../scripts/extension-api.mjs";
import { seedTemplate } from "./project-fixture.mjs";
import { qaTempRoot } from "./temp-directory.mjs";

const root = path.resolve(import.meta.dirname, "..");
const record = JSON.parse(await fs.readFile(path.join(root, RECORD), "utf8"));
const surface = extensionSurface(root);

test("the public extension API matches its reviewed record", () => {
  const differences = surfaceDifferences(record, surface);
  assert.deepEqual(
    differences,
    [],
    `src/extension changed:\n  ${differences.join("\n  ")}\nCheck the change against docs/EXTENSION-API.md, then run npm run api:record.`,
  );
  assert.equal(record.apiVersion, API_VERSION);
});

test("deprecated exports stay, marked, until the API version that removes them", () => {
  validateDeprecations();
  for (const entry of points.api.deprecations.filter(
    (item) => item.kind === "export",
  )) {
    const [file, name] = entry.name.split("#");
    const description = surface.modules[file]?.[name];
    if (entry.removedIn <= API_VERSION)
      assert.equal(description, undefined, `${entry.name} is due for removal`);
    else {
      assert.ok(description, `${entry.name} is removed before its time`);
      assert.match(
        description,
        /^@deprecated /,
        `${entry.name} needs @deprecated`,
      );
    }
  }
});

test("an export disappears only when the register schedules it", () => {
  const before = {
    apiVersion: 2,
    modules: { "src/extension/index.ts": { Kept: "type {}", Gone: "type {}" } },
  };
  const after = {
    apiVersion: 2,
    modules: { "src/extension/index.ts": { Kept: "type {}" } },
  };
  const removed = removedExports(before, after);
  assert.deepEqual(removed, ["src/extension/index.ts#Gone"]);
  const api = (removedIn) => ({
    version: 2,
    oldestSupported: 1,
    deprecations: [
      {
        kind: "export",
        name: "src/extension/index.ts#Gone",
        since: "1.5.4",
        removedIn,
        replacement: "Use Kept.",
      },
    ],
  });
  assert.deepEqual(unscheduledRemovals(removed, api(2)), []);
  assert.deepEqual(unscheduledRemovals(removed, api(3)), removed);
  assert.deepEqual(
    unscheduledRemovals(removed, { ...api(2), deprecations: [] }),
    removed,
  );
});

test("the deprecation register is complete and well formed", () => {
  const valid = {
    kind: "slot",
    name: "site.footer",
    since: "1.5.4",
    removedIn: 2,
    replacement: "Use site.floating.",
  };
  validateDeprecations({
    version: 1,
    oldestSupported: 1,
    deprecations: [valid],
  });
  for (const broken of [
    { ...valid, kind: "theme" },
    { ...valid, since: "soon" },
    { ...valid, removedIn: 1 },
    { ...valid, replacement: " " },
  ])
    assert.throws(
      () =>
        validateDeprecations({
          version: 1,
          oldestSupported: 1,
          deprecations: [broken],
        }),
      /deprecation/,
      JSON.stringify(broken),
    );
  assert.throws(
    () =>
      validateDeprecations({
        version: 1,
        oldestSupported: 1,
        deprecations: [valid, valid],
      }),
    /once/,
  );
  assert.throws(
    () =>
      validateDeprecations({
        version: 1,
        oldestSupported: 2,
        deprecations: [],
      }),
    /oldestSupported/,
  );
});

test("an older API version and deprecated extension points load with warnings", () => {
  const api = {
    version: 2,
    oldestSupported: 1,
    deprecations: [
      {
        kind: "slot",
        name: "site.footer",
        since: "1.5.4",
        removedIn: 3,
        replacement: "Use site.floating.",
      },
      {
        kind: "manifest-field",
        name: "generateOptions",
        since: "1.5.4",
        removedIn: 3,
        replacement: "Options are always generated.",
      },
    ],
  };
  const warnings = deprecationWarnings(
    {
      id: "older",
      apiVersion: 1,
      slots: ["site.footer"],
      generateOptions: true,
    },
    "plugins",
    api,
  );
  assert.equal(warnings.length, 3, warnings.join("\n"));
  assert.match(warnings[0], /extension API 1; 2 is current/);
  assert.match(warnings[1], /slot site\.footer.*Use site\.floating/);
  assert.match(warnings[2], /manifest-field generateOptions/);
  assert.deepEqual(
    deprecationWarnings(
      { id: "current", apiVersion: 2, slots: [] },
      "plugins",
      api,
    ),
    [],
  );
});

test("bundled extensions target the current API without deprecation warnings", () => {
  const catalog = loadCatalog(root);
  for (const manifest of [...catalog.templates, ...catalog.plugins]) {
    assert.equal(manifest.apiVersion, API_VERSION, manifest.id);
    assert.deepEqual(extensionWarnings(manifest), [], manifest.id);
  }
});

test("a manifest for a newer or retired API version is refused with the way out", async (t) => {
  const sandbox = await fs.mkdtemp(path.join(qaTempRoot, "extension-api-"));
  t.after(() => fs.rm(sandbox, { recursive: true, force: true }));
  await seedTemplate(sandbox, "classic");
  const directory = path.join(sandbox, "src/plugins/probe");
  await fs.mkdir(directory, { recursive: true });
  await fs.writeFile(path.join(directory, "probe.tsx"), "export default 0;");
  const declare = (apiVersion) =>
    fs.writeFile(
      path.join(directory, "manifest.json"),
      JSON.stringify({
        id: "probe",
        name: "Probe",
        version: "1.0.0",
        apiVersion,
        entry: "probe.tsx",
        slots: ["site.footer"],
        optionsSchema: { type: "object", additionalProperties: false },
      }),
    );
  await declare(API_VERSION + 1);
  assert.throws(
    () => loadCatalog(sandbox),
    /does not have.*Upgrade FolioWeave/,
  );
  await declare(OLDEST_API_VERSION - 1);
  assert.throws(() => loadCatalog(sandbox), /no longer supported/);
  for (const value of [String(API_VERSION), 1.5, null]) {
    await declare(value);
    assert.throws(() => loadCatalog(sandbox), /extension API/, String(value));
  }
  await declare(API_VERSION);
  assert.equal(loadCatalog(sandbox).plugins[0].id, "probe");
});

test("the developer guide states the API version the code implements", async () => {
  const guide = await fs.readFile(
    path.join(root, "docs/EXTENSION-API.md"),
    "utf8",
  );
  assert.match(
    guide,
    new RegExp(`current extension API version is \\*\\*${API_VERSION}\\*\\*`),
  );
  assert.match(
    guide,
    new RegExp(
      `oldest version it still loads is \\*\\*${OLDEST_API_VERSION}\\*\\*`,
    ),
  );
  // Every public module is documented by the specifier extensions import.
  for (const file of Object.keys(surface.modules)) {
    const specifier =
      file === "src/extension/index.ts"
        ? "@/extension"
        : file.replace(/^src\//, "@/").replace(/\.tsx?$/, "");
    assert.ok(
      guide.includes(`\`${specifier}\``),
      `${specifier} is not documented`,
    );
  }
});

test("the import codemod moves extensions to the public API and leaves the core's own imports", async () => {
  const { rewrite } = await import("../scripts/codemods/extension-imports.mjs");
  const plugin = [
    'import type { PluginProps } from "@/core/contracts";',
    'import { useConsent } from "@/core/consent";',
    "import { trackEvent } from '@/core/analytics';",
    'import { useFloatingSurface } from "@/core/floating-surfaces";',
    'import { cn } from "@/lib/cn";',
  ].join("\n");
  const moved = rewrite(plugin, "src/plugins/probe/probe.tsx");
  assert.equal(
    moved,
    [
      'import type { PluginProps } from "@/extension";',
      'import { useConsent } from "@/extension/consent";',
      "import { trackEvent } from '@/extension/analytics';",
      'import { useFloatingSurface } from "@/extension/floating-surfaces";',
      'import { cn } from "@/lib/cn";',
    ].join("\n"),
  );
  assert.equal(rewrite(moved, "src/plugins/probe/probe.tsx"), moved);
  assert.equal(
    rewrite(
      'import type { TemplateModule } from "@/core/contracts";',
      "src/core/template-loader.ts",
    ),
    'import type { TemplateModule } from "@/core/contracts";',
  );
  assert.equal(
    rewrite("See `src/core/consent.ts`.", "docs/PLUGINS.md"),
    "See `src/extension/consent.ts`.",
  );
});

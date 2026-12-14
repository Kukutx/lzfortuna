import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import {
  composeProfileSchema,
  loadBlocks,
  requirableBlocks,
  withBlockValues,
} from "../src/core/blocks.mjs";
import {
  loadCatalog,
  requireProfileBlocks,
  resolveExtensions,
} from "../src/core/extensions.mjs";
import { publishedProfile } from "../src/site/content-policy.mjs";
import { createProjectContext } from "../scripts/project-context.mjs";
import { prepareProfileSchema } from "../scripts/plugin-contracts.mjs";
import { scaffoldBlock } from "../scripts/template-scaffold.mjs";
import { seedProjectDefinitions } from "./project-fixture.mjs";
import { qaTempRoot } from "./temp-directory.mjs";
import { DEMO_PROFILE } from "../src/core/profile-files.mjs";

const root = path.resolve(import.meta.dirname, "..");
const read = async (file) =>
  JSON.parse(await fs.readFile(path.join(root, file), "utf8"));
const demo = await read(DEMO_PROFILE);
const core = await read("src/core/profile.schema.json");

async function sandbox(t) {
  const directory = await fs.mkdtemp(path.join(qaTempRoot, "blocks-"));
  t.after(() => fs.rm(directory, { recursive: true, force: true }));
  await seedProjectDefinitions(directory);
  return directory;
}

async function writeBlock(directory, relative, block) {
  const target = path.join(directory, relative, "block.json");
  await fs.mkdir(path.dirname(target), { recursive: true });
  await fs.writeFile(target, JSON.stringify(block));
}

const menu = {
  key: "menu",
  empty: { sections: [] },
  schema: {
    type: "object",
    description: "A restaurant menu.",
    additionalProperties: false,
    required: ["sections"],
    properties: {
      sections: {
        type: "array",
        items: { $ref: "#/$defs/menuSection" },
      },
    },
  },
  $defs: {
    menuSection: {
      type: "object",
      additionalProperties: false,
      required: ["title"],
      properties: {
        title: { type: "string", minLength: 1 },
        image: { $ref: "#/$defs/localImage" },
      },
    },
  },
};

test("the core schema keeps only what every site has", () => {
  for (const block of ["store", "photography", "footerBook", "interlude"])
    assert.equal(core.properties[block], undefined, block);
  assert.equal(core.$defs.storeLink, undefined);
  const keys = loadBlocks(root).map((block) => [block.key, block.owner]);
  assert.deepEqual(keys, [
    ["footerBook", null],
    ["interlude", "classic"],
    ["photography", null],
    ["store", null],
  ]);
});

test("the checked-in site.schema.json is the composed schema", async () => {
  const { contents } = await prepareProfileSchema(root);
  const current = await fs.readFile(
    path.join(root, "site.schema.json"),
    "utf8",
  );
  assert.equal(current.replaceAll("\r\n", "\n"), contents);
  const { schema } = await createProjectContext(root);
  assert.deepEqual(JSON.parse(contents), schema);
});

test("a block's empty value fills the profile, and its feature switches it off", () => {
  const blocks = loadBlocks(root);
  const published = publishedProfile({ ...demo, store: undefined });
  for (const block of blocks)
    assert.ok(Object.hasOwn(published, block.key), block.key);
  assert.deepEqual(published.store, { locations: [] });
  const photography = demo.photography;
  assert.deepEqual(
    withBlockValues(
      { ...demo, features: { ...demo.features, photography: false } },
      blocks,
    ).photography,
    { intro: "", images: [] },
  );
  assert.deepEqual(withBlockValues(demo, blocks).photography, photography);
  // The empty value is a copy: publishing never shares it between profiles.
  const first = withBlockValues({ features: {} }, blocks);
  first.store.locations.push("changed");
  assert.deepEqual(withBlockValues({ features: {} }, blocks).store, {
    locations: [],
  });
});

test("an owned block is requirable by its template or family only", () => {
  const blocks = loadBlocks(root);
  assert.ok(requirableBlocks(blocks, "classic").includes("interlude"));
  assert.ok(!requirableBlocks(blocks, "refract-light").includes("interlude"));
  assert.ok(requirableBlocks(blocks, "bottega").includes("store"));
  const family = [{ key: "scene", owner: "_refract" }];
  assert.ok(requirableBlocks(family, "refract-dark").includes("scene"));
  assert.ok(requirableBlocks(family, "refract").includes("scene"));
  assert.ok(!requirableBlocks(family, "refraction").includes("scene"));
});

test("a new template brings its own block without touching the core", async (t) => {
  const directory = await sandbox(t);
  const template = path.join(directory, "src/templates/tavola");
  await fs.cp(path.join(root, "src/templates/pond"), template, {
    recursive: true,
  });
  const manifest = JSON.parse(
    await fs.readFile(path.join(template, "manifest.json"), "utf8"),
  );
  await fs.writeFile(
    path.join(template, "manifest.json"),
    JSON.stringify({ ...manifest, id: "tavola", requires: ["menu"] }),
  );
  await writeBlock(directory, "src/templates/tavola/blocks/menu", menu);

  const { validate, catalog } = await createProjectContext(directory);
  const selected = { ...demo, template: { id: "tavola" } };
  assert.ok(validate(selected));
  const extensions = resolveExtensions(selected, catalog);
  assert.throws(
    () => requireProfileBlocks(selected, extensions.template),
    /tavola needs "menu"/,
  );
  const withMenu = { ...selected, menu: { sections: [{ title: "Pizze" }] } };
  assert.ok(validate(withMenu));
  requireProfileBlocks(withMenu, extensions.template);
  assert.deepEqual(
    publishedProfile(withMenu, extensions.template.sections, catalog.blocks)
      .menu,
    withMenu.menu,
  );
  // Switching templates keeps the block; others receive the empty value.
  assert.ok(validate({ ...withMenu, template: { id: "pond" } }));
  assert.deepEqual(publishedProfile(demo, undefined, catalog.blocks).menu, {
    sections: [],
  });
  // The block's own schema still applies, and unknown fields stay errors.
  assert.ok(!validate({ ...selected, menu: { sections: [{ title: "" }] } }));
  assert.ok(!validate({ ...selected, menus: { sections: [] } }));

  // Another template cannot require a block it does not own.
  const pond = path.join(directory, "src/templates/pond/manifest.json");
  await fs.writeFile(
    pond,
    JSON.stringify({
      ...JSON.parse(await fs.readFile(pond, "utf8")),
      requires: ["menu"],
    }),
  );
  assert.throws(() => loadCatalog(directory), /pond: requires may only list/);
});

test("blocks are rejected when they would collide or reach into each other", async (t) => {
  const cases = [
    ["src/blocks/wrong", menu, /must match its directory name/],
    [
      "src/blocks/menu",
      { ...menu, empty: undefined },
      /must have required property 'empty'/,
    ],
    [
      "src/blocks/menu",
      { ...menu, schema: { ...menu.schema, type: "array" } },
      /schema\/type/,
    ],
    [
      "src/blocks/menu",
      { ...menu, $defs: { section: menu.$defs.menuSection } },
      /must start with the block key/,
    ],
    [
      "src/templates/classic/blocks/store",
      { ...menu, key: "store", $defs: {} },
      /Two content blocks use the key "store"/,
    ],
  ];
  for (const [relative, block, expected] of cases) {
    const directory = await sandbox(t);
    await writeBlock(directory, relative, block);
    assert.throws(() => loadBlocks(directory), expected, relative);
  }
  const reaching = {
    ...menu,
    schema: {
      ...menu.schema,
      properties: { link: { $ref: "#/$defs/storeLink" } },
    },
  };
  const blocks = loadBlocks(root);
  for (const [block, expected] of [
    [reaching, /must name a core definition or one of the block's own/],
    [{ ...menu, key: "site" }, /already a profile field/],
    [{ ...menu, feature: "photographyy" }, /is not a boolean in features/],
  ])
    assert.throws(
      () =>
        composeProfileSchema(core, [
          ...blocks,
          { ...block, owner: null, source: "test" },
        ]),
      expected,
    );
});

test("block create scaffolds a valid shared or owned block and never overwrites", async (t) => {
  const directory = await sandbox(t);
  assert.equal(
    await scaffoldBlock(directory, "openingNotes"),
    "src/blocks/openingNotes",
  );
  assert.equal(
    await scaffoldBlock(directory, "menu", "pond"),
    "src/templates/pond/blocks/menu",
  );
  assert.equal(
    await scaffoldBlock(directory, "scene", "_refract"),
    "src/templates/_refract/blocks/scene",
  );
  const blocks = loadBlocks(directory);
  assert.deepEqual(
    blocks
      .filter((block) => ["menu", "openingNotes", "scene"].includes(block.key))
      .map((block) => [block.key, block.owner]),
    [
      ["menu", "pond"],
      ["openingNotes", null],
      ["scene", "_refract"],
    ],
  );
  composeProfileSchema(core, blocks);
  await assert.rejects(scaffoldBlock(directory, "menu"), /already exists/);
  await assert.rejects(
    scaffoldBlock(directory, "store", "pond"),
    /already exists/,
  );
  await assert.rejects(
    scaffoldBlock(directory, "notes", "missing"),
    /Unknown template/,
  );
  await assert.rejects(scaffoldBlock(directory, "Menu"), /Block key/);
});

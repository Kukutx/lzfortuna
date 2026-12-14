import assert from "node:assert/strict";
import test from "node:test";
import {
  editableBlocks,
  readableError,
  replaceBlock,
  RESERVED_BLOCKS,
} from "../scripts/profile-edit.mjs";

const profile = {
  $schema: "./site.schema.json",
  site: { identity: { name: "A" } },
  hero: { summary: [] },
  template: { id: "classic" },
  plugins: { music: { enabled: true } },
};

test("Studio lists the content blocks, not the template or plugins", () => {
  assert.deepEqual(editableBlocks(profile), ["site", "hero"]);
  for (const key of RESERVED_BLOCKS)
    assert.ok(!editableBlocks(profile).includes(key));
});

test("a block is replaced on a copy and keeps its position", () => {
  const next = replaceBlock(profile, "site", { identity: { name: "B" } });
  assert.equal(next.site.identity.name, "B");
  assert.equal(profile.site.identity.name, "A");
  assert.deepEqual(Object.keys(next), Object.keys(profile));
});

test("a new block is added and an existing one can be removed", () => {
  assert.deepEqual(replaceBlock(profile, "store", { tagline: "x" }).store, {
    tagline: "x",
  });
  assert.ok(!("hero" in replaceBlock(profile, "hero", null, { remove: true })));
});

test("reserved, malformed and empty edits are refused", () => {
  assert.throws(
    () => replaceBlock(profile, "template", {}),
    /templates and plugins/,
  );
  assert.throws(
    () => replaceBlock(profile, "plugins", {}),
    /templates and plugins/,
  );
  assert.throws(
    () => replaceBlock(profile, "$schema", "x"),
    /Not a profile block/,
  );
  assert.throws(
    () => replaceBlock(profile, "__proto__", {}),
    /Not a profile block/,
  );
  assert.throws(() => replaceBlock(profile, "site"), /No value/);
});

test("schema errors read as one line per problem", () => {
  const raw = `Invalid site profile: ${JSON.stringify([
    { instancePath: "/hero", message: "must be object", params: {} },
    {
      instancePath: "/site/identity",
      message: "must NOT have additional properties",
      params: { additionalProperty: "nickname" },
    },
  ])}`;
  assert.equal(
    readableError(raw),
    "hero: must be object\nsite › identity: must NOT have additional properties (nickname)",
  );
  assert.equal(readableError("Something else"), "Something else");
});

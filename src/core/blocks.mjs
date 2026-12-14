import fs from "node:fs";
import path from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import blockSchema from "./block.schema.json" with { type: "json" };

/**
 * Content blocks are the profile fields that only some sites have: a shop's
 * locations, a photography section, a closing quote. Each block brings its
 * own schema and the inert value templates read when a profile has none, so
 * adding a kind of site adds a block instead of editing the core schema.
 *
 * A shared block lives in `src/blocks/<key>/block.json` and any template may
 * use it. A block that belongs to one template lives in
 * `src/templates/<directory>/blocks/<key>/block.json`; only that template, or
 * for a `_<family>` directory the family's templates, may require it.
 */

/** Core fields a profile may omit; a template that needs one requires it. */
export const CORE_OPTIONAL_PATHS = Object.freeze(["site.contact"]);

const validateBlockFile = new Ajv2020({
  allErrors: true,
  strict: false,
}).compile(blockSchema);

function readBlockDirectory(directory, owner, root) {
  let entries;
  try {
    entries = fs.readdirSync(directory, { withFileTypes: true });
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
  return entries
    .filter((entry) => entry.isDirectory())
    .map((entry) => {
      const filename = path.join(directory, entry.name, "block.json");
      const where = path.relative(root, filename).replaceAll("\\", "/");
      let block;
      try {
        block = JSON.parse(fs.readFileSync(filename, "utf8"));
      } catch (error) {
        throw new Error(`${where}: ${error.message}`);
      }
      if (!validateBlockFile(block))
        throw new Error(
          `${where}: ${validateBlockFile.errors
            .map((error) => `${error.instancePath || "block"} ${error.message}`)
            .join("; ")}`,
        );
      if (block.key !== entry.name)
        throw new Error(
          `${where}: key "${block.key}" must match its directory name`,
        );
      const prefix = new RegExp(`^${block.key}[A-Z][A-Za-z0-9]*$`);
      for (const name of Object.keys(block.$defs ?? {}))
        if (!prefix.test(name))
          throw new Error(
            `${where}: definition "${name}" must start with the block key, such as ${block.key}Item`,
          );
      return { ...block, owner, source: where };
    });
}

/** Every block of a project, sorted by key. Keys are unique across owners. */
export function loadBlocks(root) {
  const blocks = readBlockDirectory(path.join(root, "src/blocks"), null, root);
  const templates = path.join(root, "src/templates");
  for (const entry of fs.readdirSync(templates, { withFileTypes: true }))
    if (entry.isDirectory())
      blocks.push(
        ...readBlockDirectory(
          path.join(templates, entry.name, "blocks"),
          entry.name,
          root,
        ),
      );
  const seen = new Map();
  for (const block of blocks) {
    if (seen.has(block.key))
      throw new Error(
        `Two content blocks use the key "${block.key}": ${seen.get(block.key)} and ${block.source}`,
      );
    seen.set(block.key, block.source);
  }
  return blocks.sort((a, b) => a.key.localeCompare(b.key));
}

/** Whether a template may require a block: shared blocks are open to all,
 * an owned block to its template or, for a `_<family>` owner, the family. */
export function blockVisibleTo(block, templateId) {
  if (block.owner === null || block.owner === templateId) return true;
  if (!block.owner.startsWith("_")) return false;
  const family = block.owner.slice(1);
  return templateId === family || templateId.startsWith(`${family}-`);
}

/** What a template may list under "requires". */
export function requirableBlocks(blocks, templateId) {
  return [
    ...CORE_OPTIONAL_PATHS,
    ...blocks
      .filter((block) => blockVisibleTo(block, templateId))
      .map((block) => block.key),
  ];
}

function references(value, found = []) {
  if (Array.isArray(value)) value.forEach((item) => references(item, found));
  else if (value && typeof value === "object")
    for (const [key, child] of Object.entries(value))
      if (key === "$ref" && typeof child === "string") found.push(child);
      else references(child, found);
  return found;
}

export const COMPOSED_SCHEMA_NOTE =
  "Generated from src/core/profile.schema.json and the content blocks by npm run plugins:generate. Edit those files, not this one.";

/**
 * The full profile schema: the core plus one optional property per block.
 * A block may reference the core definitions and its own, never another
 * block's, so blocks stay independent of each other.
 */
export function composeProfileSchema(core, blocks) {
  const schema = structuredClone(core);
  const coreDefinitions = new Set(Object.keys(core.$defs ?? {}));
  const features = core.properties.features?.properties ?? {};
  schema.$defs ??= {};
  for (const block of blocks) {
    if (Object.hasOwn(schema.properties, block.key))
      throw new Error(
        `${block.source}: "${block.key}" is already a profile field`,
      );
    if (
      block.feature !== undefined &&
      features[block.feature]?.type !== "boolean"
    )
      throw new Error(
        `${block.source}: feature "${block.feature}" is not a boolean in features`,
      );
    const own = new Set(Object.keys(block.$defs ?? {}));
    for (const name of own)
      if (Object.hasOwn(schema.$defs, name))
        throw new Error(`${block.source}: definition "${name}" already exists`);
    for (const reference of references([block.schema, block.$defs ?? {}])) {
      const name = reference.match(/^#\/\$defs\/([A-Za-z0-9]+)$/)?.[1];
      if (!name || !(coreDefinitions.has(name) || own.has(name)))
        throw new Error(
          `${block.source}: $ref ${reference} must name a core definition or one of the block's own`,
        );
    }
    Object.assign(schema.$defs, structuredClone(block.$defs ?? {}));
    schema.properties[block.key] = structuredClone(block.schema);
  }
  // The composed schema describes the whole profile, not only the core.
  return {
    $schema: schema.$schema,
    $comment: COMPOSED_SCHEMA_NOTE,
    ...schema,
    title: "FolioWeave site profile",
    description:
      "Everything a FolioWeave site publishes: the core fields every site has and one optional field per content block.",
  };
}

/** The profile as templates read it: every block present, either the
 * author's value or the block's empty one. */
export function withBlockValues(config, blocks) {
  return Object.fromEntries(
    blocks.map((block) => {
      const on =
        block.feature === undefined || config.features?.[block.feature];
      const value = config[block.key];
      return [
        block.key,
        on && value !== undefined ? value : structuredClone(block.empty),
      ];
    }),
  );
}

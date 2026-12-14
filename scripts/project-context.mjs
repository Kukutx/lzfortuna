import fs from "node:fs/promises";
import path from "node:path";
import Ajv2020 from "ajv/dist/2020.js";
import { composeProfileSchema } from "../src/core/blocks.mjs";
import { loadCatalog } from "../src/core/extensions.mjs";

/** A fresh snapshot per preparation; no module-level caches in the dev watcher. */
export async function createProjectContext(root) {
  root = path.resolve(root);
  const read = async (name) =>
    JSON.parse(await fs.readFile(path.join(root, name), "utf8"));
  const [core, routes] = await Promise.all([
    read("src/core/profile.schema.json"),
    read("src/site/routes.json"),
  ]);
  const catalog = loadCatalog(root);
  // Validation uses the schema composed from its sources, never the checked-in
  // site.schema.json, which exists for editors and is kept current by
  // npm run plugins:check.
  const schema = composeProfileSchema(core, catalog.blocks);
  const ajv = new Ajv2020({
    allErrors: true,
    strict: false,
    validateFormats: false,
    code: { source: true },
  });
  return {
    root,
    schema,
    routes,
    catalog,
    ajv,
    validate: ajv.compile(schema),
  };
}

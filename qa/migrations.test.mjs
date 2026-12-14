// site-names: keep (old profile file names are the subject of these tests).
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  PROFILE_MIGRATIONS,
  legacyProfileFiles,
  migrateProfile,
  pendingMigrations,
  renameLegacyProfileFiles,
} from "../src/core/migrations.mjs";
import { prepareContent } from "../scripts/content-build.mjs";
import { qaTempRoot } from "./temp-directory.mjs";

const demo = JSON.parse(fs.readFileSync("governance/demo-site.json", "utf8"));

const olderProfile = () => {
  const profile = structuredClone(demo);
  profile.$schema = "./portfolio.schema.json";
  profile.features.demoRoutes = false;
  profile.seo.caseStudiesDescription = "Selected work.";
  profile.site.navigation[0].demoOnly = false;
  return profile;
};

test("migration ids are unique and the demo profile is current", () => {
  const ids = PROFILE_MIGRATIONS.map((migration) => migration.id);
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(pendingMigrations(demo), []);
});

test("an older profile is migrated to the current format once, without touching the original", () => {
  const older = olderProfile();
  const before = structuredClone(older);
  const { profile, applied } = migrateProfile(older);
  assert.deepEqual(applied, ["site-schema-name", "retire-example-routes"]);
  assert.deepEqual(profile, demo);
  assert.deepEqual(older, before);
  assert.deepEqual(migrateProfile(profile).applied, []);
});

test("the content build names the upgrade when an older profile no longer validates", async () => {
  await assert.rejects(
    prepareContent(process.cwd(), olderProfile()),
    /older format\. Run npm run folio -- upgrade to apply: site-schema-name, retire-example-routes/,
  );
});

test("a profile under its old file name is renamed once, and the build says how", async (t) => {
  const root = fs.mkdtempSync(path.join(qaTempRoot, "legacy-profile-"));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  fs.writeFileSync(path.join(root, "portfolio.json"), "{}\n");
  await assert.rejects(
    prepareContent(root),
    /portfolio\.json is now site\.json\. Run npm run folio -- upgrade/,
  );
  assert.deepEqual(renameLegacyProfileFiles(root), [
    ["portfolio.json", "site.json"],
  ]);
  assert.equal(fs.readFileSync(path.join(root, "site.json"), "utf8"), "{}\n");
  assert.deepEqual(legacyProfileFiles(root), []);
  // Both names present is a conflict for the author, not a rename.
  fs.writeFileSync(path.join(root, "portfolio.json"), "{}\n");
  assert.deepEqual(legacyProfileFiles(root), []);
});

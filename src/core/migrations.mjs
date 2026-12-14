// Profile format migrations. Each release that changes what a profile may
// contain adds one entry here; `npm run folio -- upgrade` applies the pending
// entries in order to the author's profile, and the content build names them
// when an older profile no longer validates. A migration only removes or
// reshapes what the new format no longer accepts, and applying it twice
// changes nothing.
//
// site-names: keep (this file names the old profile files on purpose).

import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

/** Profile files a release renamed, oldest first: [old name, new name]. */
export const RENAMED_PROFILE_FILES = [["portfolio.json", "site.json"]];

/** The renamed profile files still under their old name in `root`. */
export function legacyProfileFiles(root) {
  return RENAMED_PROFILE_FILES.filter(
    ([from, to]) =>
      fs.existsSync(path.join(root, from)) &&
      !fs.existsSync(path.join(root, to)),
  );
}

/** Moves them, with git when the file is tracked so its history follows. */
export function renameLegacyProfileFiles(root) {
  const moved = legacyProfileFiles(root);
  for (const [from, to] of moved) {
    try {
      execFileSync("git", ["mv", from, to], { cwd: root, stdio: "ignore" });
    } catch {
      fs.renameSync(path.join(root, from), path.join(root, to));
    }
  }
  return moved;
}

const navigation = (profile) =>
  Array.isArray(profile.site?.navigation) ? profile.site.navigation : [];

export const PROFILE_MIGRATIONS = [
  {
    id: "site-schema-name",
    description:
      "Point $schema at site.schema.json, the new name of portfolio.schema.json.",
    applies: (profile) => profile.$schema === "./portfolio.schema.json",
    apply(profile) {
      profile.$schema = "./site.schema.json";
      return profile;
    },
  },
  {
    id: "retire-example-routes",
    description:
      "Remove the switch and flags of the retired example case-study pages (features.demoRoutes, site.navigation[].demoOnly, seo.caseStudiesDescription).",
    applies: (profile) =>
      Object.hasOwn(profile.features ?? {}, "demoRoutes") ||
      Object.hasOwn(profile.seo ?? {}, "caseStudiesDescription") ||
      navigation(profile).some((item) => Object.hasOwn(item ?? {}, "demoOnly")),
    apply(profile) {
      if (profile.features) delete profile.features.demoRoutes;
      if (profile.seo) delete profile.seo.caseStudiesDescription;
      for (const item of navigation(profile)) delete item?.demoOnly;
      return profile;
    },
  },
];

export function pendingMigrations(profile, migrations = PROFILE_MIGRATIONS) {
  if (!profile || typeof profile !== "object") return [];
  return migrations.filter((migration) => migration.applies(profile));
}

/** Returns a migrated copy and the ids of the migrations it applied. */
export function migrateProfile(profile, migrations = PROFILE_MIGRATIONS) {
  let next = structuredClone(profile);
  const applied = [];
  for (const migration of migrations)
    if (migration.applies(next)) {
      next = migration.apply(next);
      applied.push(migration.id);
    }
  return { profile: next, applied };
}

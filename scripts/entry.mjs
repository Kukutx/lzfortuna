import fs from "node:fs";
import { fileURLToPath } from "node:url";

/**
 * True when the module this `import.meta` belongs to is the script Node was
 * started with. Comparing `import.meta.url` with the path as typed fails when
 * the project is reached through a symlink, a Windows junction or a `subst`
 * drive, because Node loads the module from its real path; the command then
 * did nothing and exited 0, so a check failed open.
 */
export function isEntry(meta) {
  if (typeof meta.main === "boolean") return meta.main;
  if (!process.argv[1]) return false;
  try {
    return (
      fs.realpathSync(process.argv[1]) ===
      fs.realpathSync(fileURLToPath(meta.url))
    );
  } catch {
    return false;
  }
}

import crypto from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";

const manifestPath = path.resolve("qa/assets-manifest.json");
const publicRoot = path.resolve("public");
const manifest = JSON.parse(await fs.readFile(manifestPath, "utf8"));

const failures = [];
let exact = 0;

for (const asset of manifest.assets) {
  const filePath = path.join(publicRoot, asset.publicPath);
  try {
    const buffer = await fs.readFile(filePath);
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
    if (buffer.length !== asset.size || sha256 !== asset.sha256) {
      failures.push({
        type: "mismatch",
        publicPath: asset.publicPath,
        expectedSize: asset.size,
        actualSize: buffer.length,
        expectedSha256: asset.sha256,
        actualSha256: sha256,
      });
    } else {
      exact += 1;
    }
  } catch (error) {
    failures.push({
      type: "missing",
      publicPath: asset.publicPath,
      message: error instanceof Error ? error.message : String(error),
    });
  }
}

if (manifest.count !== manifest.assets.length)
  failures.push({
    type: "count",
    expected: manifest.count,
    actual: manifest.assets.length,
  });

// The inventory is complete: a file that appears in public/ without an entry
// is an unreviewed addition. Templates own public/templates/ (with their
// credits) and public/portfolio/ is generated publication output.
const listed = new Set(manifest.assets.map((asset) => asset.publicPath));
const ignored = (relative) =>
  relative.startsWith("templates/") ||
  relative.startsWith("portfolio/") ||
  relative.startsWith(".portfolio-build-");
for (const entry of await fs.readdir(publicRoot, {
  recursive: true,
  withFileTypes: true,
})) {
  if (!entry.isFile()) continue;
  const relative = path
    .relative(publicRoot, path.join(entry.parentPath, entry.name))
    .replaceAll("\\", "/");
  if (!ignored(relative) && !listed.has(relative))
    failures.push({ type: "unlisted", publicPath: relative });
}

const summary = {
  expectedAssets: manifest.count,
  exactAssets: exact,
  failures: failures.length,
};

console.log(JSON.stringify(summary, null, 2));
if (failures.length) {
  console.error(JSON.stringify(failures, null, 2));
  process.exitCode = 1;
}

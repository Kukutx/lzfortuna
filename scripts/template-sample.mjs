// A template's sample content (src/templates/<id>/sample.json): what a store
// template shows before the owner has written their own, such as a menu and
// opening hours. The wizard, the CLI, Studio and the preview sandbox apply it
// the same way: it only fills what the profile lacks, so the author's content
// always wins.
import fs from "node:fs";
import path from "node:path";

export function templateSamplePath(root, id) {
  return path.join(root, "src/templates", id, "sample.json");
}

/** The template's sample, or null when it has none. */
export function readTemplateSample(root, id) {
  const file = templateSamplePath(root, id);
  return fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : null;
}

/**
 * The profile with the sample's top-level blocks it does not have yet, and
 * the sample's settings for template `id` when it has none. The profile
 * passed in is not changed.
 */
export function fillFromSample(profile, sample, id) {
  const next = structuredClone(profile);
  if (!sample) return next;
  for (const [key, value] of Object.entries(sample))
    if (key !== "template" && next[key] === undefined)
      next[key] = structuredClone(value);
  const settings = sample.template?.settings?.[id];
  if (settings !== undefined) {
    next.template ??= { id: "classic" };
    next.template.settings ??= {};
    if (next.template.settings[id] === undefined)
      next.template.settings[id] = structuredClone(settings);
  }
  return next;
}

/**
 * Translation files: `content/translations/<locale>.json` repeats the parts of
 * the profile whose wording changes, in another language. Publication merges
 * one onto the profile for each published language, then validates the result
 * like the profile itself. Pure functions; no file access.
 *
 * Matching rules:
 * - objects are matched key by key, and every key must exist in the profile;
 * - a list whose items all carry an `id` (projects) is written as an object
 *   keyed by those ids;
 * - any other list is either written whole, in its translated order (rich
 *   text, keywords, greetings), or as an object keyed by item position
 *   (`{ "0": { "label": "Chi sono" } }`) when only some fields change;
 * - only text can change. Addresses, identifiers, numbers, switches and option
 *   values belong to the profile and are shared by every language.
 *
 * Which strings are text comes from the schemas: a string with an `enum`,
 * `const`, `format` or `pattern` is a value, not wording. `"x-translate"`
 * (true or false) on a schema node decides explicitly, which template and
 * plugin option schemas can use.
 */

const isPlainObject = (value) =>
  Boolean(value) && typeof value === "object" && !Array.isArray(value);

/** Plain-string fields that hold identifiers or settings, never wording. */
const STRUCTURAL_KEYS = new Set([
  "$schema",
  "id",
  "sectionId",
  "locale",
  "timeZone",
  "project",
  "icon",
  "slot",
]);

/** Keys whose values tie a list item to something outside the text. */
const ANCHOR_KEYS = new Set([
  "id",
  "href",
  "sectionId",
  "icon",
  "src",
  "image",
]);

/** Wording has letters and is not an address. */
export function looksLikeText(value) {
  const text = value.trim();
  if (!text) return false;
  if (/^[a-z][a-z0-9+.-]*:\S+$/i.test(text)) return false;
  if (/^[/#]/.test(text)) return false;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text)) return false;
  return /\p{L}/u.test(text);
}

function pointer(root, ref) {
  if (typeof ref !== "string" || !ref.startsWith("#")) return undefined;
  return ref
    .slice(1)
    .split("/")
    .filter(Boolean)
    .reduce(
      (node, part) =>
        node?.[
          decodeURIComponent(part).replaceAll("~1", "/").replaceAll("~0", "~")
        ],
      root,
    );
}

/** Flattens references and combinators into the plain schema nodes that apply. */
function expand(candidates) {
  const out = [];
  const visit = ({ node, root }, seen) => {
    if (!isPlainObject(node) || seen.has(node)) return;
    seen = new Set(seen).add(node);
    out.push({ node, root });
    if (node.$ref) visit({ node: pointer(root, node.$ref), root }, seen);
    for (const key of ["allOf", "anyOf", "oneOf"])
      for (const sub of node[key] ?? []) visit({ node: sub, root }, seen);
    for (const key of ["then", "else"])
      if (node[key]) visit({ node: node[key], root }, seen);
  };
  candidates.forEach((candidate) => visit(candidate, new Set()));
  return out;
}

function childCandidates(candidates, key) {
  const out = [];
  for (const { node, root } of expand(candidates)) {
    if (typeof key === "number") {
      if (Array.isArray(node.prefixItems) && key < node.prefixItems.length)
        out.push({ node: node.prefixItems[key], root });
      else if (isPlainObject(node.items)) out.push({ node: node.items, root });
      continue;
    }
    if (node.properties && Object.hasOwn(node.properties, key)) {
      out.push({ node: node.properties[key], root });
      continue;
    }
    let matched = false;
    for (const [pattern, sub] of Object.entries(node.patternProperties ?? {}))
      if (new RegExp(pattern, "u").test(key)) {
        out.push({ node: sub, root });
        matched = true;
      }
    if (!matched && isPlainObject(node.additionalProperties))
      out.push({ node: node.additionalProperties, root });
  }
  return out;
}

/**
 * Schema lookup for a profile: the core schema, with each template's and
 * plugin's own options schema where their settings sit
 * (`template.settings.<id>`, `plugins.<id>.options`).
 */
export function createSchemaLookup({ schema, catalog }) {
  const optionSchemas = new Map();
  for (const template of catalog?.templates ?? [])
    if (template.optionsSchema)
      optionSchemas.set(
        `template.settings.${template.id}`,
        template.optionsSchema,
      );
  for (const plugin of catalog?.plugins ?? [])
    if (plugin.optionsSchema)
      optionSchemas.set(`plugins.${plugin.id}.options`, plugin.optionsSchema);
  const root = [{ node: schema, root: schema }];
  return {
    root,
    child(candidates, path, key) {
      const own = optionSchemas.get([...path, key].join("."));
      if (own && path.every((part) => typeof part === "string"))
        return [{ node: own, root: own }];
      return childCandidates(candidates, key);
    },
  };
}

function isText(candidates, key, value) {
  const nodes = expand(candidates).map(({ node }) => node);
  const decided = nodes.find(
    (node) => typeof node["x-translate"] === "boolean",
  );
  if (decided) return decided["x-translate"] && value.trim() !== "";
  if (
    nodes.some(
      (node) =>
        "enum" in node ||
        "const" in node ||
        "format" in node ||
        "pattern" in node,
    )
  )
    return false;
  if (typeof key === "string" && STRUCTURAL_KEYS.has(key)) return false;
  return looksLikeText(value);
}

/** `projects[open-atlas].story.body`, `site.navigation[0].label`. */
export function formatAddress(path) {
  return path
    .map((part, index) =>
      typeof part === "number"
        ? `[${part}]`
        : isPlainObject(part)
          ? `[${part.id}]`
          : index === 0
            ? part
            : `.${part}`,
    )
    .join("");
}

const keyedById = (list) =>
  list.length > 0 &&
  list.every(
    (item) => isPlainObject(item) && typeof item.id === "string" && item.id,
  );

const positionKeys = (value, length) =>
  isPlainObject(value) &&
  Object.keys(value).every(
    (key) => /^(?:0|[1-9]\d*)$/.test(key) && Number(key) < length,
  );

function anchors(value, out = []) {
  if (Array.isArray(value)) value.forEach((item) => anchors(item, out));
  else if (isPlainObject(value))
    for (const [key, item] of Object.entries(value)) {
      if (ANCHOR_KEYS.has(key) && typeof item === "string")
        out.push(`${key}=${item}`);
      else anchors(item, out);
    }
  return out;
}

const signature = (list) =>
  list
    .map((item) => anchors(item).sort().join(" "))
    .filter(Boolean)
    .sort()
    .join("\n");

/** Text leaves under a value, with their address and their position in it. */
function textsOf(value, candidates, path, lookup, relative = [], out = []) {
  if (typeof value === "string") {
    const key = path.at(-1);
    if (isText(candidates, typeof key === "string" ? key : undefined, value))
      out.push({ path, relative, value });
  } else if (Array.isArray(value)) {
    const byId = keyedById(value);
    value.forEach((item, index) =>
      textsOf(
        item,
        lookup.child(candidates, path, index),
        [...path, byId ? { id: item.id } : index],
        lookup,
        [...relative, index],
        out,
      ),
    );
  } else if (isPlainObject(value))
    for (const [name, item] of Object.entries(value))
      textsOf(
        item,
        lookup.child(candidates, path, name),
        [...path, name],
        lookup,
        [...relative, name],
        out,
      );
  return out;
}

/**
 * Merges a translation onto a profile. Returns the translated profile and a
 * report: `errors` (the file does not fit the profile), `warnings`, `missing`
 * (text the file does not translate), `unchanged` (translated to the same
 * words, which is right for names) and the counts behind a coverage figure.
 * The caller validates the merged profile against the schema.
 */
export function applyTranslation(profile, translation, lookup) {
  const report = {
    errors: [],
    warnings: [],
    missing: [],
    unchanged: [],
    total: 0,
    translated: 0,
  };
  const fail = (path, message) =>
    report.errors.push(`${formatAddress(path) || "(file)"} ${message}`);

  const walk = (base, over, candidates, path, covered) => {
    const key = path.at(-1);
    const childPath = (part) => [...path, part];
    if (typeof base === "string") {
      const text = isText(
        candidates,
        typeof key === "string" ? key : undefined,
        base,
      );
      if (over === undefined) {
        if (text) {
          report.total += 1;
          if (covered) report.translated += 1;
          else report.missing.push(formatAddress(path));
        }
        return base;
      }
      if (typeof over !== "string") {
        fail(path, "must be text, as in the profile.");
        return base;
      }
      if (!text) {
        if (over !== base)
          fail(
            path,
            base.trim()
              ? "is an address, identifier or option value, which every language shares. Remove it from the translation."
              : "is empty in the profile, so there is nothing to translate.",
          );
        return base;
      }
      report.total += 1;
      if (!over.trim()) {
        report.missing.push(formatAddress(path));
        return base;
      }
      report.translated += 1;
      if (over === base) report.unchanged.push(formatAddress(path));
      return over;
    }
    if (Array.isArray(base)) {
      const byId = keyedById(base);
      const item = (value, index, overItem, inherited) =>
        walk(
          value,
          overItem,
          lookup.child(candidates, path, index),
          childPath(byId ? { id: value.id } : index),
          inherited,
        );
      if (over === undefined)
        return base.map((value, index) =>
          item(value, index, undefined, covered),
        );
      if (byId) {
        if (!isPlainObject(over)) {
          fail(
            path,
            "lists items by id: write an object keyed by each item's id.",
          );
          return base;
        }
        for (const id of Object.keys(over))
          if (!base.some((value) => value.id === id))
            fail(childPath({ id }), "matches no item of the profile.");
        return base.map((value, index) =>
          item(value, index, over[value.id], covered),
        );
      }
      if (positionKeys(over, base.length))
        return base.map((value, index) =>
          item(value, index, over[String(index)], covered),
        );
      if (!Array.isArray(over)) {
        fail(
          path,
          `is a list: write the whole translated list, or an object keyed by position (0 to ${base.length - 1}).`,
        );
        return base;
      }
      // A list written whole replaces the profile's; its text counts as
      // translated, and the schema checks the new list. Text left at the same
      // place with the same words is reported as unchanged.
      base.forEach((value, index) => item(value, index, undefined, true));
      for (const text of textsOf(base, candidates, path, lookup)) {
        const counterpart = text.relative.reduce(
          (node, part) => (node == null ? undefined : node[part]),
          over,
        );
        if (counterpart === text.value)
          report.unchanged.push(formatAddress(text.path));
      }
      if (base.some(isPlainObject) && signature(base) !== signature(over))
        report.warnings.push(
          `${formatAddress(path)} links, images or ids differ from the profile's list. If an item was added or removed there, update the translation.`,
        );
      return over;
    }
    if (isPlainObject(base)) {
      if (over !== undefined && !isPlainObject(over)) {
        fail(path, "must be an object, as in the profile.");
        over = undefined;
      }
      if (over)
        for (const name of Object.keys(over))
          if (!Object.hasOwn(base, name))
            fail(childPath(name), "does not exist in the profile.");
      return Object.fromEntries(
        Object.entries(base).map(([name, value]) => [
          name,
          walk(
            value,
            over?.[name],
            lookup.child(candidates, path, name),
            childPath(name),
            covered,
          ),
        ]),
      );
    }
    if (over !== undefined && over !== base)
      fail(path, "is not text; only text can be translated.");
    return base;
  };

  if (!isPlainObject(translation)) {
    fail([], "must be a JSON object.");
    return { profile, ...report };
  }
  // A `$schema` line helps editors and is not part of the translation.
  const { $schema: _editorSchema, ...content } = translation;
  void _editorSchema;
  const merged = walk(profile, content, lookup.root, [], false);
  return { profile: merged, ...report };
}

/** Every translatable text of a profile, by address. */
export function translatableTexts(profile, lookup) {
  return textsOf(profile, lookup.root, [], lookup).map(({ path, value }) => ({
    address: formatAddress(path),
    path,
    value,
  }));
}

/**
 * A starting translation file: every text of the profile in its current
 * wording, laid out the way `applyTranslation` matches it. Projects and other
 * lists with ids are keyed by id. Flowing text (strings, rich text segments,
 * paragraphs) is copied whole, since word order and emphasis change between
 * languages. Other lists, such as links and images, are keyed by position and
 * carry only their text, so addresses stay in the profile alone.
 */
/** A string, a paragraph of segments or a segment with its own `text`. */
const isFlowingText = (item) =>
  typeof item === "string" ||
  Array.isArray(item) ||
  (isPlainObject(item) && typeof item.text === "string");

export function translationSkeleton(profile, lookup) {
  const walk = (value, candidates, path) => {
    if (typeof value === "string") {
      const key = path.at(-1);
      return isText(
        candidates,
        typeof key === "string" ? key : undefined,
        value,
      )
        ? value
        : undefined;
    }
    if (Array.isArray(value)) {
      const byId = keyedById(value);
      const items = value.map((item, index) =>
        walk(item, lookup.child(candidates, path, index), [
          ...path,
          byId ? { id: item.id } : index,
        ]),
      );
      if (items.every((item) => item === undefined)) return undefined;
      if (byId)
        return Object.fromEntries(
          value
            .map((item, index) => [item.id, items[index]])
            .filter(([, item]) => item !== undefined),
        );
      if (value.some(isFlowingText)) return structuredClone(value);
      return Object.fromEntries(
        items
          .map((item, index) => [String(index), item])
          .filter(([, item]) => item !== undefined),
      );
    }
    if (isPlainObject(value)) {
      const entries = Object.entries(value)
        .map(([name, item]) => [
          name,
          walk(item, lookup.child(candidates, path, name), [...path, name]),
        ])
        .filter(([, item]) => item !== undefined);
      return entries.length ? Object.fromEntries(entries) : undefined;
    }
    return undefined;
  };
  return walk(profile, lookup.root, []) ?? {};
}

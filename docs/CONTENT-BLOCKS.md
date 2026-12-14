# Content blocks

A site profile has two kinds of fields. The core fields are the ones every
site has: identity, location, links, navigation, SEO, the feature switches,
the template and its plugins, deployment. Everything else is a **content
block**: a top-level field that only some kinds of site need, such as a shop's
locations and prices or a photography section. Each block brings its own
schema and the value templates read when a profile does not have it, so a new
kind of site adds a block instead of editing the core schema.

## Where blocks live

| Block                                     | Owner                | Used by                                         |
| ----------------------------------------- | -------------------- | ----------------------------------------------- |
| `src/blocks/store/`                       | shared               | Bottega, Tavola, Atelier, business plugins, SEO |
| `src/blocks/photography/`                 | shared               | Classic, Stack, Pond                            |
| `src/blocks/footerBook/`                  | shared               | Classic, Stack                                  |
| `src/templates/classic/blocks/interlude/` | the Classic template | Classic                                         |

- A **shared** block lives in `src/blocks/<key>/block.json`. Any template may
  read or require it, and plugins read it from the published profile.
- An **owned** block lives in `src/templates/<directory>/blocks/<key>/block.json`.
  Only that template may require it. A block in a template family directory
  (`src/templates/_<family>/blocks/`) belongs to the family's templates.
  Move a block to `src/blocks/` once a second design needs it.

The core schema is `src/core/profile.schema.json`. `npm run plugins:generate`
composes it with every block into `site.schema.json`, the file a profile's
`"$schema"` points at for editor completion; `npm run plugins:check` (part of
`npm run lint` and of every build) fails when that file is stale. Validation
composes the schema from the same sources, so the checked-in file can never
disagree with what is enforced. Do not edit `site.schema.json` by hand.

## A block file

```json
{
  "$schema": "../../core/block.schema.json",
  "key": "menu",
  "empty": { "sections": [] },
  "schema": {
    "type": "object",
    "description": "A restaurant menu: sections of dishes with prices.",
    "additionalProperties": false,
    "required": ["sections"],
    "properties": {
      "sections": {
        "type": "array",
        "items": { "$ref": "#/$defs/menuSection" }
      }
    }
  },
  "$defs": {
    "menuSection": {
      "type": "object",
      "additionalProperties": false,
      "required": ["title", "items"],
      "properties": {
        "title": { "type": "string", "minLength": 1 },
        "image": { "$ref": "#/$defs/localImage" },
        "items": { "type": "array", "items": { "type": "object" } }
      }
    }
  }
}
```

| Field     | Meaning                                                                                                                         |
| --------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `key`     | The profile field the block owns. It matches the directory name, and no core field or other block uses it.                      |
| `schema`  | The JSON Schema of the value: an object with a `description`, which editors show.                                               |
| `$defs`   | Definitions the schema references, named with the key as prefix (`menuSection`), so two blocks never collide.                   |
| `empty`   | What templates receive when the profile has no such block: an inert value of the same shape that renders nothing.               |
| `feature` | Optional. A boolean in `features`; while it is false, templates receive `empty` (`photography` follows `features.photography`). |

A block's schema may reference the core definitions (`localImage`,
`mediaAsset`, `richTextSegment`, `projectAction` and the rest of
`src/core/profile.schema.json`'s `$defs`) and its own, never another block's:
blocks stay independent of each other. `src/core/block.schema.json` describes
the file, and loading fails with the file's path and the reason when a block
breaks a rule.

Images, PDFs and audio a block references go through the same publication as
the rest of the profile: they are checked, hashed and copied when published.

## Using a block in a template

Publication fills every block, so a template reads one complete shape:

```tsx
const Home: TemplateModule["Home"] = ({ context }) => {
  const { sections } = context.blocks.menu;
  return sections.length ? <Menu sections={sections} /> : null;
};
```

`context.blocks` is typed from the composed schema after `npm run content:build`
(`ContentBlocks` in `src/site/schema.ts`). A template that cannot render
without a block lists it in its manifest:

```json
"requires": ["menu"]
```

Selecting that template for a profile without the block fails with the
block's name, and `studio` shows the template as needing it. `requires` may
name the shared blocks, the template's own blocks and the optional core field
`site.contact`.

`context.store`, `context.photography` and `context.closingQuote` (the
`footerBook` block) remain as shorthands from the first template API; new code
reads `context.blocks`.

## Adding a block

1. Run `npm run folio -- block create <key> --template <id>` for a block one
   template owns, or without `--template` for a shared one. It writes a
   starting `block.json`; describe the content in its schema.
2. Run `npm run plugins:generate`, then `npm run content:build`.
3. Read it from `context.blocks.<key>` and list it under `requires` if the
   template needs it.
4. Add the block to a template's `sample.json` so previews and
   `npm run qa:profiles` show it filled in.
5. Add a test beside the template's other tests for any rule the schema cannot
   express.

Plugins read shared blocks from the published profile. A block that only one
plugin uses, with its own directory under the plugin, is planned together with
the plugin context.

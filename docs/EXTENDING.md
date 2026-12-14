# Extending FolioWeave

Normal editing belongs in `site.json`, `content/blogs/` and
`content/assets/portfolio/`. See [PERSONALIZATION.md](PERSONALIZATION.md). The example profile is content only; never add a real product, brand or person to it.

## Content contracts

Content that only some sites need is a content block with its own schema
([CONTENT-BLOCKS.md](CONTENT-BLOCKS.md)); it does not change the core. A field
every site has belongs in the core schema, `src/core/profile.schema.json`:
extend it, update both the personal and demo author profiles, and add a
pipeline test. Run `npm run plugins:generate` to compose `site.schema.json`
and `npm run content:build` to generate the TypeScript contract, validator,
sanitized configuration, published article index and media manifest.
`content:check` rejects source errors and stale or extra outputs.

Cross-field rules belong in `src/site/content-policy.mjs`; filesystem and
image checks belong in `scripts/content-build.mjs`. Do not duplicate schema
validation in each UI component. Breaking schema changes are intentional; there
is no legacy runtime adapter.

## Pages and sections

Register hand-authored routes in `src/site/routes.json`, implement their
App Router page under `src/app/[language]/` and begin it with
`await requirePublishedRoute("/your-route")`. The registry
feeds publication, internal-link validation, sitemap and QA. Markdown routes are
derived from content automatically.

Home navigation uses known section IDs from the publication policy and matching
hashes. Optional sections are filtered by feature flags. Add a section to the
server-side `HomePage` composition and policy together.

Template modules own their presentation and share core content through `TemplateModule`. Independent plugins use semantic slots. See [TEMPLATES.md](TEMPLATES.md) and [PLUGINS.md](PLUGINS.md) for each kind, and [EXTENSION-API.md](EXTENSION-API.md) for what the public extension API covers, how it is versioned and how parts of it are deprecated. Thin App Router entries still own routing.

## Rendering and motion

Keep static composition on the server; pass server-rendered children to small
client interaction shells. Stateful camera, resume and gallery behavior remains
explicit. Import components directly rather than expanding client barrel imports.

Reuse `useMediaQuery`, `useViewportActivity`, `useMotionActivity` and the
scroll helpers. Continuous motion must respect reduced-motion preference,
visibility and pointer capability. Decorative effects must not mutate content
styles. Server HTML must remain readable before JavaScript loads.

Use `MediaCarousel` for image sequences and `mediaDimensions` for intrinsic
image geometry. Use responsive source selection for real alternate artwork.
Thumbnail cropping remains owned by its fixed-ratio card.

## Styling

Approved visual output is a compatibility contract: refactors and performance work must not silently redesign it. See [DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

`src/templates/classic/styles.css` preserves the ordered portfolio stylesheet cascade.
Readable source is divided by responsibility under `src/templates/classic/styles/`.
Tokens belong in `src/styles/theme.css`; new component-local rules should use
CSS Modules. Do not move declarations across cascade boundaries without geometry
and screenshot checks.

```bash
npm run format:styles
npm run check
npm run audit:prod
npm run qa:all
npm run qa:visual-fixtures
```

The browser matrix tests six widths and classic scrollbars. Lifecycle tests add
interruption, keyboard, hash restoration and no-JavaScript checks. Review the
screenshots alongside assertions.

## Integrations and publication

The weather integration uses bounded requests and the shared cache policy.
Missing weather is an explicit unavailable state, not a fabricated temperature
or icon.
Keep upstream response limits and request cancellation when adding integrations.

Protected generic demo media remains under `public/` and is checked against
`qa/assets-manifest.json`. Author assets are separate. Repository visibility,
deployment access, profile ownership and media licensing are independent
boundaries; see [ARCHITECTURE.md](ARCHITECTURE.md) and
[REPOSITORY-MODEL.md](REPOSITORY-MODEL.md).

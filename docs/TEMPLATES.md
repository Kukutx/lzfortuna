# Templates and the integration contract

FolioWeave selects one template per build. Profiles without a `template` field
use `classic` and do not enable plugins. Template selection, source content and
plugin settings are independent.

| Template        | Category | Presentation                                                      | Implementation                              |
| --------------- | -------- | ----------------------------------------------------------------- | ------------------------------------------- |
| `classic`       | personal | Editorial sections, photography and tactile objects               | `src/templates/classic/`                    |
| `refract-light` | personal | White opening and contrasting dark sections with a globe scene    | `src/templates/refract-light/`, `_refract/` |
| `refract-dark`  | personal | Warm dark opening and light drawing stages with a globe scene     | `src/templates/refract-dark/`, `_refract/`  |
| `stack`         | personal | One column: portraits, experience, a fan of work and a chat       | `src/templates/stack/`                      |
| `pond`          | personal | One screen over an ASCII koi pond with a light/dark switch        | `src/templates/pond/`                       |
| `ticket-club`   | personal | Links hung as tickets on a line, with a sealed letter             | `src/templates/ticket-club/`                |
| `bottega`       | store    | A small shop: locations, hours, products, prices and one-tap chat | `src/templates/bottega/`                    |
| `tavola`        | store    | A restaurant or café: the menu with allergens, open now, hours    | `src/templates/tavola/`                     |
| `atelier`       | store    | Work by appointment: services, team, finished work and booking    | `src/templates/atelier/`                    |

Stack has light, dark and automatic appearances (its `appearance` option). Pond
follows the visitor's system theme and offers a switch. The other templates
keep one fixed palette.

`npm run folio -- templates` lists the same catalog from the manifests.

Refract's two styles form a template family: each has its own manifest and
entries, and both import the scene, profile adapter, styles and views from
`src/templates/_refract/`. Selecting one fixes the style for that build;
visitors do not get a light/dark switch. See [REFRACT.md](REFRACT.md) for the
profile adapter, available settings and credits.

### Template families

A directory whose name starts with `_` is not a template: the catalog skips it.
It holds code that several styles of one design share, and only that design's
templates may import it: `_refract` is open to `refract` and `refract-<style>`,
not to Classic, a plugin or a shared module. A family imports neither a
concrete template nor another family. `npm run lint` enforces both rules, so a
family cannot turn into a library that unrelated templates depend on. Code that
several unrelated templates need belongs in `src/components/`, `src/lib/` or
`src/hooks/` instead.

## Use the CLI

```sh
npm run personalize
npm run folio -- templates
npm run folio -- template use classic --dry-run
npm run folio -- template use classic
npm run folio -- template use refract-light --dry-run
npm run folio -- template use refract-dark
npm run folio -- doctor
```

`main` and `develop` retain the canonical demo. Authors use their profile branch,
as before. Stop development before changing extensions; restart it after a CLI
change so generated imports and CSP headers agree. Production changes require a
new build and deployment. `doctor` checks configuration and generated publication;
it does not contact or provision third-party services.

The CLI validates the candidate before changing the profile and rolls back the
profile if publication fails. Switching retains content, asset sources and plugin
options. Incompatible enabled plugins produce an error: disable that plugin or
add its required slot to the destination template before switching.

A store template needs its content block, such as `store` for a menu and
opening hours, before anything can be published. When the profile does not
have it yet, `npm run folio -- template use tavola --sample` (and the setup
wizard, which offers it) starts from the template's `sample.json`: the sample
fills only the blocks and template settings the profile lacks, and the owner
replaces its text in `site.json` afterwards.

```json
{
  "template": {
    "id": "classic",
    "settings": {
      "classic": {}
    }
  }
}
```

Settings are keyed by template id so switching can preserve each design's options.
`--options file.json` replaces the selected template's settings object with the
JSON file's contents; include any existing options you want to retain. Other
templates' saved settings stay intact. Only the selected template's settings
enter generated publication. These are public settings, never secrets.

## Bring in another Next.js + React design

```sh
npm run folio -- template create your-template
```

This creates an integration scaffold under `src/templates/your-template/`. It is
a starting point for the incoming design, not another finished portfolio theme.
The command refuses to overwrite an existing directory. The catalog discovers
manifests at build time; registering a template does not add it to the browser.
Template source changes belong on a feature branch from `develop`; the CLI refuses
to create shared template source on the protected `personal` branch.

Keep the incoming design's components, local styles and assets together. Each
view has its own entry file and default export, typed with `TemplateModule` from
`@/extension` ([EXTENSION-API.md](EXTENSION-API.md)). Do not combine these entries into a barrel imported by
the root layout: that also pulls page-specific client code into other routes.

| Export      | Input                             | Responsibility                                                     |
| ----------- | --------------------------------- | ------------------------------------------------------------------ |
| `Layout`    | `children`, `context`, `slots`    | Persistent site shell; render children and each supplied slot once |
| `Home`      | `context`                         | Homepage and declared navigation sections                          |
| `BlogIndex` | `posts`, `context`                | Published article list                                             |
| `BlogPost`  | `post`, `afterArticle`, `context` | Article and the supplied comments slot                             |
| `BlogTag`   | `tag`, `context`                  | Filtered articles and tag navigation                               |

`context` supplies published site identity, introduction, biography, projects,
writing settings, feature switches, every content block (`blocks`) and this
template's options. It does not expose another template's options.

Content that only some sites have is a content block with its own schema:
`store`, `photography` and `footerBook` are shared blocks under `src/blocks/`,
and Classic owns `interlude` in `src/templates/classic/blocks/`. A template can
bring a block of its own the same way ([CONTENT-BLOCKS.md](CONTENT-BLOCKS.md)).
A template that renders one lists it under `"requires"` in its manifest, and
selecting that template for a profile without the block fails with the block's
name. Classic requires `photography`, `footerBook` and `interlude`; Refract
none. Publication fills an omitted block with the block's empty value, so
every template reads one complete shape. `context.store`,
`context.photography` and `context.closingQuote` remain as shorthands for
`context.blocks.store`, `.photography` and `.footerBook`.

The core retains filesystem routes, metadata, static article parameters, sitemap,
content publication, validation and the root HTML document. Do not copy another
project's `app/layout.tsx`, `next.config`, lockfile or content build over these.
Declare additional routes in the existing route registry and use the publication
guard. Template selection alone does not register new filesystem routes.

The root supplies `slots.top`, `slots.footer`, `slots.floating` and
`slots.languages` to the persistent template layout. Place `slots.top` first
in the page's flow, before the header and after the skip link (a notice bar
goes there; a fixed header would cover it, so offer `site.top` only with a
header that is static or sticky), the footer and floating slots in the footer
and floating layer, and the language menu where a visitor looks for it,
usually the footer.
The menu is empty on a site with one language. `context.language` is the
page's language (its `locale`, address `path` and text direction `dir`), and
`context.site` already carries that language's text ([LANGUAGES.md](LANGUAGES.md)).
Keep the template's own wording in a `messages.ts` beside it, one dictionary
per language picked with `pickMessages` from `@/i18n/format`, and choose it on
the server from `context.language.locale`. Client components receive what they
show as props or through a provider built from `context` (Classic's
`content.ts` and `ClassicContentProvider`); they never import the profile
(`@/site`, `@/config/site`), which would send the whole profile, in the
default language, to every page. Render `afterArticle`
exactly once in `BlogPost`. Include a slot
in the manifest only when the template actually supports it. Per-article plugins
receive a stable id, title and canonical site-relative href; a template must not
replace this id with a DOM selector or a visual title.

```json
{
  "id": "your-template",
  "name": "Your template",
  "description": "A short description for the CLI.",
  "version": "1.0.0",
  "apiVersion": 1,
  "entries": {
    "Layout": "layout.tsx",
    "Home": "home.tsx",
    "BlogIndex": "blog-index.tsx",
    "BlogPost": "blog-post.tsx",
    "BlogTag": "blog-tag.tsx"
  },
  "slots": ["site.floating", "site.footer", "article.after"],
  "sections": ["home", "work", "contact"],
  "optionsSchema": { "type": "object", "additionalProperties": false }
}
```

The id must match the directory. Entry files are local `.tsx` modules. API version
mismatches, missing entries, invalid settings and unsupported slots fail before
publication. Template-specific navigation is checked against `sections`; existing
Classic navigation entries for unavailable sections are omitted from publication
without deleting author input.

Use `ArticleBody` from `@/components/blog/article-body` for Markdown content. It
owns GFM, stable heading anchors, image geometry and external-link behavior; its
`components` prop allows code-block presentation. The core article route emits
BlogPosting JSON-LD exactly once. Use `context.capabilities.writing` to omit a
Writing link when the published site has no articles. The scaffold demonstrates
these contracts, including feature-aware work sections.

### Optional views, extra pages and stores

A template may bring its own 404 page: add `"NotFound": "not-found.tsx"` to its
`entries`. The view receives `{ context }` and renders inside the template's
layout; templates without one use the core's page.

The browser's own colour (`theme-color`, the address bar on phones) is the
author's `site.themeColor`. A template that paints a dark page names its
colours with a `browserColors(context)` export next to the Layout's default
export, returning `{ light?, dark? }` CSS colours for each colour scheme; a
scheme it leaves out keeps the author's colour. Pond returns both papers,
Refract Dark its scene's background, and Stack, Tavola and Atelier their dark
palette's background when that palette is chosen. `qa/extensions.test.mjs`
checks that each colour appears in the template's own CSS. A theme switch that repaints the page at run time
adds a `theme-color` tag of its own first in the head (see
`src/templates/pond/theme.ts`) instead of changing the tags React renders.

A template may also add pages of its own, served at `/<path>`:

```json
"pages": [
  { "id": "catalog", "entry": "catalog.tsx", "path": "products", "pathOption": "catalogPath" }
]
```

The entry default-exports a component taking `{ context }` and exports
`describe(context)` returning `{ title, description? }` for the page's metadata.
`pathOption` names a string option in the template's own `optionsSchema`, so an
author can give the page an address in their language (`"prodotti"`). Paths are
lowercase single segments; `api`, `blogs`, `tools` and registered routes are
reserved. Only the selected template's pages exist; they join the sitemap.

`store` is a shared content block for a shop or small business: its locations
and opening hours, contact channels (phone, WhatsApp, email, other links), a
catalog of product kinds and a services price list (see
`src/blocks/store/block.json`).
A store template lists `"requires": ["store"]`; other templates receive an empty
block (`{ "locations": [] }`) and may ignore it. Beyond the essentials the block
carries what a real shop's site needs: a location's photo with `imageAlt` and
an `imageCredit` its source requires ("Foto: Google Maps"), a sentence per page
in `notes.catalog` and `notes.services`, the catalog's and services' shorter
`cardTitle` and `cardText` for the home page and an `imageLabel` on their
pictures ("Immagine illustrativa"), and `hoursSummary`, one footer line when
every location keeps the same hours. `seo.title` replaces the generated page
title.

`context.pluginLinks` lists the enabled plugins' pages and actions as menus
show them. An action link (`kind: "action"`) opens what the plugin offers from
anywhere on the site through its hash, such as `#book` for the booking form,
`#contact-form` for the contact form and `#cookies` for the cookie settings. A
store template can point its booking button at `#book` when that link is
present and fall back to WhatsApp or a call otherwise, and list the actions in
its footer (Tavola does both, naming them in the site's language).

`requires` may also name the optional core field `"site.contact"`. Templates
that show an email address list it, so a shop's profile without one is
accepted by templates that do not need it and refused, with the reason, by
those that do.

For the gallery, a manifest may set `"category"` (`personal`, the default, or
`store`), `"preview"`, a `.webp`, `.png` or `.jpg` picture of the template in
its directory (`npm run templates:previews` captures them from the demo
profile), and `"translations"`, such as
`{ "zh": { "description": "…" } }`, which Studio shows in that browser language.
Plugin manifests accept the same `translations`. An optional `sample.json` beside the manifest holds data the
template needs that an ordinary profile may lack (a store block, the template's
own settings); previews use it to fill only what the profile does not have.

## Preview and choose templates

```sh
npm run studio
npm run preview:template -- <template-id> [--profile author|demo|file.json] [--fill file.json] [--merge file.json] [--port 3210]
```

`studio` opens a local page (127.0.0.1 only) that shows every template as a
gallery card, previews any of them with the author's own content, switches the
template and turns plugins on and off through the same validated profile update
as the CLI. Restart `npm run dev` after a template or plugin change.

Its Content section edits `site.json` one top-level block at a time (site,
hero, projects, store and the rest; `template` and `plugins` stay with the
gallery and the switches). Saving runs the same schema, asset and route checks
as a build and publishes the result, so a running `npm run dev` updates without
a restart; when a check fails nothing is written and the problems are listed one
per line. The page refuses to save over a `site.json` that changed since it
was loaded.

`preview:template` serves one template from a disposable sandbox in
`.generated/template-preview-<id>/`. The sandbox copies the source and keeps it in
step with your edits, owns its own generated files and published assets, and
never writes the real profile; `--clean <id>` removes a sandbox left behind by an
interrupted run. `--fill` adds only what the profile lacks; `--merge` overlays a
file over it. Each preview is a full development server, so run one at a time.

## Styles and interaction

Classic owns its ordered cascade under `src/templates/classic/styles.css` and
`styles/`. Its home composition, About, navigation and scroll interactions live
in the same template directory. Shared media components remain reusable.
The application root no longer imports Classic's portfolio styles unconditionally.

Refract keeps its shared styles and scene modules in its family directory,
`src/templates/_refract/`. Its two template entry sets select a fixed style and
consume the same profile contract. Keep scene implementation in the family
directory rather than having one template import the other. Blog views belong to the template contract; a
homepage Canvas scene must not become a dependency of every article route.

Classic's blog index has a native search control at the Home button's bottom-right
position. It searches published titles, subtitles, summaries and tags; Markdown
body content is not sent to the search client. The search panel loads when opened.
Classic articles show a return-to-top control after scrolling. These controls are not plugins. Other templates can opt into the shared
components under `src/components/blog/` and the summary projection in
`src/blog/search.ts`; they are not injected into another template's views.

Use CSS Modules for new components. Define plugin tokens on the persistent shell
or on `:root[data-template="your-template"]`:

```css
--fw-font: system-ui, sans-serif;
--fw-surface: #ffffff;
--fw-text: #18212b;
--fw-border: #ccd6dd;
--fw-accent: #145a73;
--fw-on-accent: #ffffff;
--fw-radius: 16px;
--fw-plugin-layer: 18000;
```

A next/font family exists only as a class on the template's shell, while
floating plugins and dialogs render outside it. Set `--fw-font` from the layout
with `PluginFont` (`@/components/system/plugin-font`), which writes the
generated family name to the document:

```tsx
<PluginFont
  template="your-template"
  family={sans.style.fontFamily}
  heading={serif.style.fontFamily}
/>
```

Optional tokens let plugin sections and dialogs match the template more
closely: `--fw-heading-font` and `--fw-heading-weight` set their headings
(default: `--fw-font` at weight 650), and `--fw-content-width` and
`--fw-content-gutter` align sections in the footer slot, such as the map and
the contact form, with the template's own container (default: 1080px wide with
a 20px gutter).

The optional `--fw-floating-right` token gives right-docked controls a common
right edge. Classic publishes Home's existing inset (responsive 16–32px, 16px
at widths up to 900px). Music uses it without importing Classic or moving native
controls; templates that omit it keep the player's own 14px/9px fallback. This
controls horizontal placement only. Optional `--fw-floating-bottom-right` and
`--fw-floating-bottom-center` tokens provide music's default bottom spacing for
each position. Classic reserves 80px on the right (including a 20px gap above its
44px native control) and 16px at bottom center, increasing both for safe areas.
Explicit music `offsetBottom` overrides these defaults. Other templates can omit
the tokens to retain the player's 24px desktop / 18px small-screen fallback.

Avoid importing another template or global resets from plugins. Own one scroller,
respect reduced motion, preserve keyboard access and make content readable before
hydration. Plugins do not depend on Classic's Motion values, section ids or Lenis.
Module isolation is not a sandbox for untrusted third-party code.

Author images and audio belong under `content/assets/portfolio/`, with public
URLs under `/portfolio/`. Existing shared demo assets remain governed by the
asset manifest. Namespace any additional static design assets to avoid collisions;
static files placed directly in `public/` are publicly served independently of
template selection and are not filtered by the author publication pipeline.

## Verify an incoming template

```sh
npm run check
npm run qa:extensions
npm run qa:extension-browser
npm run qa:route-loading
```

The extension browser suite creates an independent template in an ignored,
project-local sandbox, builds it with music and comments, verifies navigation and
failure states, then switches back to Classic with plugins disabled and builds
again. It never rewrites the real profile. It uses a simulated Giscus transport,
so no live comments or GitHub discussions are created.

Each finished design also needs its own reviewed visual and interaction coverage.
The existing geometry, lifecycle and pixel suites describe Classic. Keep them as
Classic's compatibility contract; do not compare a new design to its screenshots
or update its baselines to accommodate another template.

For the two bundled Refract templates, run `npm run qa:refract`. It validates their
shared option and scene contracts, builds each style in a disposable project-local
demo fixture, and checks the resulting pages in a browser. It preserves the real
profile and original media. See [REFRACT.md](REFRACT.md) for focused commands.

The handoff for a new template should include code, route list, content examples,
dependencies, asset ownership and desktop/mobile reference images. Registering a
manifest is not a substitute for reviewing that design's production output.

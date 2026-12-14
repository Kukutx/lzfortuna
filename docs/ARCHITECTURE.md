# Content, publication and interaction contracts

FolioWeave is a single application with a shared publication core, selectable templates, local plugins and separately owned author content. Profiles without explicit extension settings select Classic with no plugins. [TEMPLATES.md](TEMPLATES.md) lists the other built-in templates, and `npm run folio -- templates` reads the same catalog from their manifests. See also [REFRACT.md](REFRACT.md) and [PLUGINS.md](PLUGINS.md).

## Template ownership

The core owns routes, metadata, published content, article identity, validation,
and plugin slots. A template implements five view entries: layout, home, blog
index, blog article, and tag page. Only the selected template's entries are
generated into the application. Templates consume `TemplateContext` rather than
reading another template's configuration or importing another project's app root.

Classic owns its editorial composition under `src/templates/classic/`. Refract
Light and Refract Dark have separate manifest directories and share their scene,
content adapter, and views under `src/templates/_refract/`. Their palette is fixed
by the selected entry; it is not a stored visitor theme. Scene geometry and
interaction fixes apply to both styles through the shared implementation.

Both Refract templates read the same author profile as Classic. Template options
provide presentation-specific details, while author identity, project content,
articles, and contact links retain their existing sources. A template need not
render every Classic section or object. It must honor its declared sections and
slots, omit unavailable navigation destinations, and keep article ids stable.

Home-only scene code stays outside the shared layout and article import graphs.
Plugins receive the core's semantic context and styling tokens; they do not
control a template's native navigation or Canvas lifecycle.

## One authoring and build workflow

Edit `site.json`, Markdown in `content/blogs/`, original files in
`content/assets/portfolio/`, and optionally the resume source in
`content/resume/`. URLs remain `/portfolio/...`; source filesystem paths
are not browser URLs. `public/portfolio/` is ignored, generated output, never an
authoring directory.

Run `npm run content:build` after editing content. Development and production
builds invoke it automatically. `npm run content:check` is read-only validation
of source and generated output; it rejects stale, missing or extra published
files. The personalization wizard uses the same pipeline.

1. Validate JSON Schema, locale/time zone, unique project IDs and route references.
2. Validate author references, including disabled projects and draft articles.
3. Resolve the published profile, registered routes and published articles.
4. Read actual image dimensions, sizes and hashes.
5. Prepare all configuration, type, validator, article and media outputs.
6. Re-check the branch/profile publication boundary immediately before writing.
7. Commit generated outputs under an exclusive lock, rolling back on failure.

Image references must be canonical local image paths, without URL parameters,
fragments or encoded path aliases. Profile image/PDF/icon fields are distinct
schema contracts. Markdown inline and reference links are analyzed: local
downloads participate in the publication manifest, and published articles cannot
link to unpublished local routes. Draft-only downloads stay in author storage.

Published portfolio assets are byte snapshots from validation, not source paths
read again during replacement. Their dimensions, hashes and copied bytes therefore
describe the same version even if an author edits a source during the build.

Unreferenced originals are allowed in the author directory. Disabled content is
removed from the runtime configuration, not only hidden with CSS. Draft images
are not copied into `public/portfolio/`. Rebuild before deployment after changing
publication flags. During local development, `scripts/dev.mjs` watches the authoring
inputs and runs this same atomic publication pipeline without restarting Next.js.
Invalid edits keep the last valid generated output and report the validation error.
The publication lock remains authoritative, so do not run competing manual writers
against an active content rebuild.

### Resume source

The resume is the one author asset that is derived rather than supplied.
`content/resume/resume.json` is validated against `resume.schema.json` and
rendered by a pure function to a self-contained HTML document;
`npm run resume:build` prints that document with the pinned Chromium into the
PDF and preview that `site.resume` references. Rendering needs a browser, which
deployment builds do not have, so the outputs are committed and
`content/resume/resume.lock.json` records the fingerprint of the rendered HTML
and render settings together with the output hashes. `content:check` recomputes
the fingerprint without a browser and fails closed when the source, the
template, the configured targets, or the committed bytes disagree, and when a
lock or a misnamed source is present without `resume.json`. The build writes
only canonical `/portfolio/` targets, replaces only files recorded in the lock
unless told to adopt them, and renders only when the output is stale.

The template uses no positioned or transformed boxes: those paint after normal
flow, and a PDF text layer follows paint order. Keeping every box in flow is what
keeps the extracted text in reading order. Text is laid out by glyph advance
width alone, and the build refuses to render without Arial-compatible font
metrics, when content exceeds one A4 page, or when it runs past the right
margin: each of those would change the document without changing its source.

If a process is killed during output replacement, inspect
`.generated/content-transaction-*` before rebuilding. Its `previous-*` entries
retain previous outputs. A surviving `.generated/content.lock` intentionally
blocks concurrent/restarted builds. Its JSON records the owner PID and transaction
directory; `journal.json` maps every target to its staged and previous paths.
Verify no build is running and complete recovery before removing that one lock.
Ordinary errors roll back and release it automatically; a failed rollback retains
both the lock and recovery files and rejects subsequent writers.

## One route policy

`src/site/routes.json` registers hand-authored pages. Add a route there and
call `await requirePublishedRoute("/your-path")` as the unconditional first
statement of its default-exported page function. The TypeScript AST check
validates the import, call and exact path; comments and conditional/dead calls
do not qualify. The checker scans pages in both directions: unregistered pages,
missing pages, duplicate URLs and unregistered custom blogs fail the build.
Route groups are normalized and private folders excluded. Unsupported public
routing conventions must acquire an explicit policy before use. A registration
has only a `path`; a custom article is published while its page is registered.

The same policy feeds navigation filtering, link checks, sitemap, custom article
publication and browser test targets. Markdown routes are derived from published
posts, so they do not need manual registration. Plugin pages under
`/tools/<path>` are derived from enabled plugins the same way (see
[PLUGINS.md](PLUGINS.md#plugin-pages)). Optional sections stay in source
navigation and become visible when their feature is enabled.

Every page lives under `src/app/[language]/`, whose segment is the page's
language. The default language's pages keep unprefixed addresses: `next.config.ts`
rewrites `/x` to `/<default>/x` and redirects `/<default>/x` to `/x`, and a
static export moves the default language's files to the root
(`promoteDefaultLanguage` in `scripts/deploy.mjs`). `content:build` writes
`src/site/languages.generated.json`, the published languages and the
addresses each additional language has; a page outside that list, such as a
registered page in another language, is a 404, and a static export drops it
(`removeUnpublished`). The language rules are in [LANGUAGES.md](LANGUAGES.md).

### Example profile

The starter ships an example profile, not example code. Its projects, photography
and interlude artwork are drawn from shapes by `scripts/demo-art.mjs` into
`public/assets/showcase/`, so the example carries no third-party product, brand,
photograph or likeness. The landscapes stand in for photographs and are
published as WebP, so the image optimizer handles them as it handles an
author's photos; the rest is SVG. The same run records the files in
`qa/assets-manifest.json`. `qa/demo-boundary.test.mjs` checks that the committed
artwork is what the generator draws (each photo by what it shows, since WebP
encoding differs slightly between platforms), that the profile references only
that artwork, neutral placeholders and framework assets, and that neither the
profile nor reusable source mentions a retired third-party name.

## Server and client ownership

The following implementation details describe Classic's rendering and motion
contract. Refract's scene ownership and lifecycle are documented in
[REFRACT.md](REFRACT.md); those designs are verified independently.

`HomePage` composes the page on the server. `HomeExperience` owns scrolling, theme
transitions and chrome, accepting server-rendered children. Static contact markup
does not belong to its client import graph. Stateful gallery, portrait, camera
and resume components remain client islands.

`useViewportActivity` owns observation and document visibility.
`useMotionActivity` adds reduced-motion and pointer-capability policy. Continuous
effects stop outside their useful lifetime; cursor decoration never writes styles
onto content elements. Content is visible in server HTML before hydration.
Scroll reveals use `useViewReveal`: once the page is interactive, content
above or below the viewport is set to its hidden variant and animates in as it
scrolls into view (section text animates out and replays each time it comes
back); content on screen at that moment stays as it is, and reduced motion,
focus reaching hidden content or printing shows it at once. `initial={false}`
with `whileInView` alone renders visible and never animates. Content on
screen at load opens with CSS keyframes that start with the first paint under
`(scripting: enabled) and (prefers-reduced-motion: no-preference)`, so nothing
is hidden at hydration; `useOpening` keeps the opening's class or attribute
only until its animations finish, so a later preference change or a print
never replays it. Photography cards keep their own CSS reveal, which also waits
for each photo to decode. Full-screen viewers (the gallery, the resume
preview) share `useModalDialog`: native modal dialog, locked page, Tab kept
inside, Escape closing at once and focus returned on close.
Hero greeting/portrait updates do not rerender About. Gallery selection does not
rerender the photography motion subtree. Reduced motion also removes staggered
text/filter work and theme spring lag, not only positional animation.
SSR-visible motion text and theme preferences use the shared media-query store:
its server snapshot matches hydration, and subsequent preference changes stay live.
Photography parallax subscriptions exist only near the viewport (240px prewarm)
while the document is visible; static/mobile/reduced-motion cards skip them.
The same viewport lifecycle owns photography image compositing, including static
cards: visible fractional-sized images keep stable sampling, while distant cards
release their `will-change` hint. Gallery preferences use the shared media-query
store so changing reduced motion also stops existing parallax subscriptions.

Chromium compiles a GPU program the first time a paint effect is rasterized, and
rasterizes only what is near the viewport. On a first visit that used to stop
the first scroll for as long as the About camera's gradients and shadows took to
compile (0.4 to 1.6 s on integrated graphics), and again at each later section.
`useRasterWarmUp` moves that work to idle time after load: it paints a copy of
each section once, a few elements per frame, inside a closed shadow root on a
fixed layer. The copy is painted at full resolution, shown at a tenth of its
size and blended one step above nothing, so it cannot be seen and cannot pass
for the page's largest paint or a layout shift; shown at full size, the copy of
the hero was reported as the largest paint. It cannot be reached by the
pointer, the keyboard, assistive technology or a selector, keeps image elements
the page has not loaded unloaded, and drops frames, media and scripts. (A
background image named in CSS is fetched when the copy is styled, which for a
deferred section is earlier than the page would have.) It steps aside while
the visitor scrolls, presses, types or moves the pointer, runs once per
document, and removes itself when done. Measured cold on
integrated graphics, the worst frame of a first full scroll fell from 400 ms or
more to under 80 ms, and LCP and CLS are unchanged. The cost is a few pauses of
about 0.1 s in the seconds after load, when the visitor is not moving anything.
Do not replace it with `will-change` or eager rendering: neither makes Chromium
rasterize content that is far from the viewport.

`ThemeScope` keeps foreground-color inheritance local to server-composed content
regions. A stable client-only Motion value is shared through `HomeForeground`;
only near-viewport, visible scopes subscribe, and re-entry immediately samples
the current color. The root still owns the original opaque background and color
curve, preserving text rasterization. Do not animate inherited `color` on `.app`:
it needlessly invalidates distant content throughout each theme spring update.
These wrappers do not import their server-rendered children into the client graph.

Each animated property has one interpolation owner. Navigation scroll geometry
and colors belong to Motion values, not an additional CSS `transition: all`.
Hover styles list only the properties they actually animate. Reduced-motion CSS
sets `transition: none`, zero animation duration and zero delay. A tiny nonzero
universal duration would activate the default `transition-property: all` on
otherwise static elements, multiplying inherited color transitions across the
document. No component depends on transition-end events for cleanup.

Navigation releases its scroll lock before starting a scroll. It keeps native
history restoration, addressable hashes, Escape handling and focus restoration.
The animated home shell opts out of automatic scroll anchoring for its entire
lifetime. Media reserves its own dimensions; the shared scroll lock restores the
viewport synchronously. This avoids a second, delayed browser correction after
modal/gutter changes without timers that could override subsequent navigation.
Other page shells keep their native anchoring policy.
The exclusion belongs directly to `.app`, not a document-wide `:has()` selector.
The gallery owns/restores the root background only when a classic gutter exists,
including the previous inline priority. Its original backdrop blur is preserved
on an independent `::before` layer, not on the moving image subtree.
The open modal retains its opacity layer for the fade lifecycle. Do not promote
individual images permanently: fractional rasterization changes their pixels.
The lightbox image box follows the authored dimensions and aspect ratio from the
media manifest before and after decode, never the raster width the optimizer
happened to select.

## Visual ownership and verification

Approved visual output is a compatibility contract. Refactoring, performance work,
dependency upgrades, and abstraction do not permit visible drift unless the prior
visual is explicitly identified as incorrect. Never regenerate baselines merely to
silence a failure; review the cause and accept only the intended regions. See
[DESIGN-SYSTEM.md](DESIGN-SYSTEM.md).

`src/templates/classic/styles.css` is an ordered import manifest; readable implementation lives
in `src/templates/classic/styles/`. Keep this order when moving declarations: it preserves
the existing cascade. New shell-local styles use a CSS Module. Tokens belong in
`src/styles/theme.css`; global reduced-motion policy belongs in `motion.css`.
Run `npm run format:styles` before the CSS contract check.

`ScreenRow` shows a project's `screens` media: one row in a fixed order that
sizes itself with a container query on its own width, so a template can put it
in any column; its parent needs a width of its own, since the row takes none
from its screens. A row with more screens than fit scrolls sideways with snap
points, shows dots that follow the scroll and move it on a tap, and becomes a
keyboard stop only while it overflows. Whether dots show is decided in CSS
from the screen count and the row width, so nothing appears after the first
paint. Motion matches the other cards: the screens rise one after another
when the row comes into view, the row zooms with its card on hover, and a
screen lifts under the pointer; with reduced motion all of it stays still.

`ResumePrinter` prints the resume sheet; its image is fetched only once someone
heads for the button. When the sheet is out, Download saves the PDF and a
click on the sheet (or Enter on it) opens `ResumePreview` with the sheet at
reading width, readable with the wheel, touch or the keyboard, with Download
PDF (and Download DOCX when `site.resume.docx` is set); on close focus returns
to the sheet.

`MediaCarousel` is the generic carousel. Image intrinsic dimensions come from the
generated media manifest, not manual `size`, `mobileSize` or `imageSize` fields.
Art-directed image selection and intentional thumbnail cropping remain explicit.
An empty carousel does not mount its observed content; filling it later mounts
the root and observer together. Autoplay subscribes to the shared live media-query
store rather than an animation-library hook that only snapshots the preference.
Photo hover scale and tilt derive from that same live preference; disabling motion
while hovered returns both to rest, and pointer exit always clears tilt targets.

Run `npm run check`, `npm run qa:all`, and `npm run qa:visual-fixtures`.
`npm run qa:profiles` runs the real homepage in an isolated minimal profile with
all optional features disabled, one greeting and one portrait. These expectations
are selected through a test-only `QA_PROFILE_PATH`, never by rewriting the author
profile. CI runs both component fixtures and this minimal-profile flow.
QA closes only the browser instances and server process trees it owns. The
ownership regression keeps an independent browser alive across a child QA run;
there is no machine-wide Playwright/Chrome process cleanup.
The lifecycle suite tests interrupted motion, live reduced-motion preference,
menu keyboard behavior, deep links and server HTML without JavaScript. Profile
tests cover demo, personal, disabled-content and publication output states.
Fixtures exercise empty/single/multiple media and portrait content at three widths.
Geometry tests cover six widths and real scrollbar gutters. Reports and screenshots
are evidence for those states, not a guarantee about every browser or device.

Reviewed, platform-specific visual baselines are tracked separately from ignored
test artifacts. CI enforces geometry and pixel budgets; see [VISUAL-QA.md](VISUAL-QA.md)
for explicit baseline approval, cross-engine checks and throttled motion budgets.
`npm run build` publishes and validates the author's content, then compiles; the
compiler performs TypeScript checking. It runs no repository test suites, so a
site builds the same way on an author's machine and on a host. `npm run check`
is the maintainer gate: lint, the branch boundary, the content test suites, then
that build. The profile publication guard lives inside `content:build` and
applies to both.
Keep validated byte snapshots and atomic publication: optimize further asset
scans only after measuring larger content sets, not by weakening integrity checks.

Profile commands and publication share `.generated/project.lock`. The CLI and
personalization wizard use `updateProfile`; preparation binds the profile bytes
and previous publication to the target project's catalog, schema and routes.
Publication rechecks these versions after staging and rejects stale preparations.
Unchanged generated text retains its timestamp. The development watcher reads a
fresh project context on every rebuild, including changes to route definitions.

An interrupted profile update keeps `.generated/profile-update.json`, containing
the exact previous and next profile text. Stop the recorded writer before recovery.
Recover any `.generated/content-transaction-*` journal first, as described above.
Compare the author profile with both recorded versions; never overwrite later
author edits. Reconcile the intended source, then remove the resolved profile
journal and project lock and run the guarded content build. The generated-output
transaction never writes author files. A live lock is not stale just because a
second command wants to build. A project lock whose writer has stopped (Ctrl+C
or a closed terminal during a build) and that left neither a profile journal
nor a content lock or transaction is taken over by the next command, with a
warning; any of those keeps it held until recovery.

Personalization creates content-addressed placeholder assets without overwriting
existing author files. The same project lock covers these additions and profile
publication; failed validation removes only unchanged files created by that run.
An unresolved profile recovery retains its new assets alongside the journal.

Template metadata, each template view and each plugin slot have separate generated
modules. `qa:route-loading` verifies the production document's module ownership;
Next Link's later speculative prefetch is measured separately from that graph.
The extension browser suite verifies the same Markdown/JSON-LD semantics with
Classic and an independent template, in addition to plugin lifecycle behavior.

## Repository visibility and ownership

Repository visibility and deployment visibility are independent. The current
FolioWeave repository is public, so every committed branch and its history must be
safe to publish. A branch name is a workflow/profile boundary, never an access
boundary.

`main` and `develop` own the reusable starter and canonical demo profile;
`personal` owns the maintained public author profile. The boundary checker keeps
profile-derived outputs with their author inputs and prevents personal content from
becoming the starter default. It also protects the reusable-core/demo dependency
boundary.

Secrets, credentials, private records and confidential media must stay outside Git
history. If a future authoring workflow genuinely requires confidentiality, use a
real access boundary rather than a branch convention. Deployment authentication
remains a separate choice from repository visibility. See
[REPOSITORY-MODEL.md](REPOSITORY-MODEL.md).

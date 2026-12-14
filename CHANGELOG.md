# Changelog

FolioWeave follows [Semantic Versioning](https://semver.org). A major version
changes the profile schema or an extension contract in a way that needs a
migration ([docs/UPGRADING.md](docs/UPGRADING.md)); a minor version adds
features; a patch fixes behaviour. Every release is a tag on `main` with the
same notes as a GitHub release.

## 1.5.4 — 2026-12-11

Known issue: a site with more than one language fails `npm run content:check`
in this release; the fix comes in 1.5.5. Sites with one language are not
affected.

- Internals: the profile's file name, the example profile's path and the
  files generated from the profile are defined once, in
  `src/core/profile-files.mjs`; scripts and checks no longer spell them out,
  and `governance/branch-policy.json` drops `profileConfig`, `demoProfile`
  and `profileSpecificFiles` (a policy from an older release that still has
  them keeps working). The demo deploy uses the same profile-owned test as
  the boundary check. Scripts and QA call the profile `profile`, not
  `portfolio`, and an unused blog helper is gone.
- Extension API: templates and plugins import the contract types from
  `@/extension` and the consent, analytics and floating-surface services from
  `@/extension/<module>`; lint refuses imports from `src/core/`. Move
  `@/core/contracts` imports to `@/extension` and `@/core/consent`,
  `@/core/analytics` or `@/core/floating-surfaces` to `@/extension/...`.
- Extension API: the version and the oldest version still loaded are declared
  in `src/core/extension-points.json`, with a register of deprecated slots,
  views, manifest fields and exports. A manifest for a newer API is refused
  with a message to upgrade; `folio doctor`, `folio templates` and
  `folio plugins` warn about deprecated use. The public surface is recorded in
  `qa/extension-api.json` and checked by lint (`npm run api:record` after an
  intended change). See `docs/EXTENSION-API.md`.
- Deploy: `DEPLOY_PROVIDER=vercel` skips the GitHub deploy workflow like an
  unset variable instead of failing it.
- The browser's own colour (`theme-color`) follows the colour scheme: a
  template names the colours of the pages it paints dark with a
  `browserColors` export on its Layout entry ([TEMPLATES.md](docs/TEMPLATES.md)).
  Pond, Stack (dark and automatic appearance), Refract Dark, Tavola's night
  palette and Atelier's ink palette no longer show a white address bar over
  a dark page. Pond's theme switch no longer leaves a second tag behind.
- Sites: `site upgrade` keeps the site's own `site.json`, media and generated
  files when a release changes the example profile, and finishes the merge;
  only conflicts in framework code stop it. `folio upgrade` rebuilds the
  generated files for the new release even when no migration is due.
- Sites: `site create` refuses a release that predates the site commands,
  since a site made from it could not upgrade itself.
- Setup: choosing a store template whose content the profile does not have
  yet offers the template's sample content instead of failing after the last
  question; `folio template use <id> --sample` does the same. The wizard reads
  answers piped one per line (`npm run folio -- setup < answers.txt`), and
  `folio setup --defaults` asks nothing.
- QA: the check for author names in shared code matches the site's names as
  written, so a site named after a common word (a bakery called Forno) no
  longer matches the word in a template's sample menu.
- QA: the runtime frame budget allows half a 60 Hz frame of timer jitter, so
  six frames measured at 100.1 ms no longer fail a 100 ms budget.
- Links: the `tel:` links the shop schema allows pass the publication check;
  content and publication checks share one list of safe link protocols.
- Security headers: `form-action` allows `mailto:`, so Stack's mail form
  works without JavaScript.
- HSTS covers the site's own host by default (`max-age=63072000`, no
  `includeSubDomains` or `preload`), so a site whose other subdomains still
  use HTTP keeps them reachable. `deployment.hsts` opts in to subdomains,
  the preload list and another `maxAge`; a preloaded domain must opt in
  before upgrading ([UPGRADING.md](docs/UPGRADING.md)).
- Copy buttons (Stack, Ticket Club, the Emojicut help) fall back to a text
  selection when the clipboard API is unavailable, and confirm only when the
  copy worked.
- Redirects: a `from` path may not contain the characters Next.js or Firebase
  read as patterns, so every host moves the same address.
- Emojicut refuses an image too large to cut safely and says so; saved file
  names drop control and bidi characters and Windows reserved names.
- Deploy: the workflow accepts a Firebase service account key
  (`FIREBASE_SERVICE_ACCOUNT`); Firebase has deprecated `FIREBASE_TOKEN`,
  which still works.
- Vercel: `claude/**` and `dependabot/**` branches create no deployment, so
  automated pull requests cannot use up the Hobby plan's 100 deployments a
  day and block a release.
- Dependencies: `npm audit` reports no vulnerabilities (minimatch `^11.0.12`
  and terser `^5.51.3` overrides, typescript-eslint refreshed);
  `allowScripts` names the three packages whose install scripts npm 11 runs.
- Code: one reduced-motion helper (`src/lib/motion.ts`) and one free-port
  helper for QA; unused exports and CSS rules are removed; COMMANDS.md lists
  every command people run.
- Languages: each published language has its own addresses (`/it`, `/zh`);
  the default language keeps its own, and its prefix redirects to them. Pages
  declare their other-language versions with `hreflang` in the head and in the
  sitemap, `<html lang>` follows the page, and every template shows a language
  menu once a site has more than one language. Plugins receive the page's
  language with that language's site facts and options. Pages moved under
  `src/app/[language]/`; a fork with its own pages follows
  [docs/UPGRADING.md](docs/UPGRADING.md). A site with one language renders the
  same pages as before.
- Classic follows the page's language: its labels, buttons, screen-reader
  names and greetings come from English, Italian and Chinese dictionaries, and
  its content from the page's context instead of module constants. The shared
  media components (gallery, carousel, resume preview, camera) and the global
  error page take their wording the same way. Client code no longer imports
  the profile: the home page sends about 10 KB less JavaScript (gzip) and
  every other page about 4 KB less; the page itself carries the content it
  shows.
- Static export: folders left empty by unpublished pages are removed, not only
  the innermost one.
- `language add` writes links and images by position with only their text,
  so their addresses stay in `site.json` alone.
- Business plugins, each off until a site enables it
  ([docs/PLUGINS.md](docs/PLUGINS.md#business-plugins)): `consent`, a cookie
  banner that follows the Italian Garante's rules (the X keeps only technical
  cookies, Reject and Accept look the same, categories start off, the choice
  expires after 180 days and `#cookies` reopens it); `analytics`, page views
  and contact clicks for Plausible, Umami, GoatCounter or Matomo, after
  consent unless the site declares an exempt setup; `contact-form`, sent
  through Formspree, Web3Forms, a webhook, WhatsApp or email; `booking`,
  table or appointment requests on the location's real opening days and
  times; `map`, addresses, hours and directions, with the OpenStreetMap map
  loaded only on request or with media consent.
- Tavola, a template for restaurants, trattorias and cafés: a menu page with
  prices, sizes, diet tags, the EU's 14 allergens and the frozen-product
  asterisk, printable and published as schema.org `Menu`; whether the
  restaurant is open now; hours and directions per location; a booking button
  that opens the booking plugin, WhatsApp or a call; the company and VAT
  details Italian sites must show; three palettes and Italian, English and
  Chinese wording.
- Atelier, a template for businesses that work by appointment, such as hair
  and beauty salons, barbers or therapy studios: services and prices from
  `store.services` with a full price-list page, how an appointment goes, the
  team (initials stand in for missing photos), finished work, client quotes
  and questions that open to their answers (also as schema.org `FAQPage`);
  each location as the schema.org business type the site chooses, with its
  services; a booking button on every page that opens the booking plugin,
  WhatsApp or a call; three palettes and Italian, English and Chinese
  wording.
- Booking: the notes hint suits the kind of booking; appointments no longer
  suggest a high chair or a table outside.
- Templates read the enabled plugins' pages and actions as
  `context.pluginLinks`. `PluginFont` sets `--fw-font` (and optionally
  `--fw-heading-font`) from a next/font family; Bottega and Ticket Club's
  plugins showed the system font before. Optional `--fw-heading-weight`,
  `--fw-content-width` and `--fw-content-gutter` tokens align plugin sections
  with a template ([docs/TEMPLATES.md](docs/TEMPLATES.md)).
- Bottega also speaks Chinese on `zh-*` sites.
- Fonts: every bundled font family now ships its SIL Open Font License text
  beside it ([docs/ASSETS.md](docs/ASSETS.md)).
- Content: text that starts with a slash, such as a price note `/ hg`, no
  longer stops publication as an unsafe asset path.
- Template families: Refract's shared code moves from
  `src/components/refract/` and `src/components/refract-blog/` into
  `src/templates/_refract/`, next to the `refract-light` and `refract-dark`
  templates that use it. A directory under `src/templates/` that starts with
  `_` holds code shared by the styles of one design; only templates named
  after it may import it, and `npm run lint` checks that boundary. Sites do
  not change.
- Content blocks: profile fields that only some sites need are blocks with
  their own schema and empty value, instead of part of the core schema.
  `store`, `photography` and `footerBook` are shared blocks in `src/blocks/`;
  Classic owns `interlude`. A template can bring its own block
  (`npm run folio -- block create <key> --template <id>`) and reads every
  block from `context.blocks`. The core schema moves to
  `src/core/profile.schema.json`; `portfolio.schema.json` is now composed from
  it and the blocks by `npm run plugins:generate`. Profiles do not change
  ([docs/CONTENT-BLOCKS.md](docs/CONTENT-BLOCKS.md)).
- Neutral example: the starter no longer ships the branded example routes
  (case studies, privacy policies, the podcast API) or the photographs and
  screenshots inherited from the original portfolio. The example profile shows
  six fictional projects, twelve landscapes and an interlude ridge drawn from
  shapes by `scripts/demo-art.mjs`, and `qa/demo-boundary.test.mjs` keeps it
  that way. The landscapes are published as WebP so that the image optimizer
  and the gallery treat them as photographs. `features.demoRoutes`,
  `site.navigation[].demoOnly` and `seo.caseStudiesDescription` are gone;
  `npm run folio -- upgrade` removes them from an existing profile, and the
  content build names that command when a profile still has them.
  `qa/assets-manifest.json` now lists every public file outside
  `public/templates/`, and `qa:assets` fails on an unlisted one.
- QA: the raster warm-up check no longer counts an image as fetched early when
  the page had already loaded the same address for another element.
- Neutral names: the profile is `site.json` (was `portfolio.json`), its
  schema `site.schema.json`, the example `governance/demo-site.json`, the
  module `src/site/` (`@/site`) with `SiteProfile` and `Site*` types and the
  `profile` export. Published `/portfolio/` URLs and `content/assets/portfolio/`
  keep their names. `npm run folio -- upgrade` renames an existing
  `portfolio.json` and updates its `$schema`; `scripts/codemods/site-names.mjs`
  does the rest for a site with its own code
  ([docs/UPGRADING.md](docs/UPGRADING.md#site-names)).
- Sites in their own repositories: `npm run folio -- site create <dir>`
  starts a site repository from a release tag (`main` at the tag,
  `personal` for the site, the framework as a fetch-only `upstream`), and
  `npm run folio -- site upgrade` moves it to a newer release
  ([docs/SITES.md](docs/SITES.md)).
- Templates, first paint: Classic's hero, Refract's intro and Stack's text
  paint with the first frame instead of after hydration; openings animate
  movement only. Mobile Lighthouse LCP on the 1.5.3 demo profile: Classic
  9.5 s → about 3.5 s, Refract about 10 s → 2–3 s, Stack 20 s → 2.4 s,
  ticket-club 4.5 s → 3.5 s. Classic's reviewed baselines keep their images:
  only the navigation's time-zone label is a darker grey, within the pixel
  budget.
- Templates, weight: pictures are served at their drawn size and load when
  near (Stack 4.4 MB → 0.4 MB, Refract 1.8 MB → 0.4 MB, Bottega 0.67 MB →
  0.37 MB, Pond 1.0 MB → 0.38 MB). Refract's globe and 404 scenes, Pond's koi
  pond and ticket-club's QR codes and paper fonts no longer load or run
  before the first screen needs them.
- Accessibility (WCAG 2.2 AA): contrast, 24 px targets, landmarks, headings,
  accessible names that contain their visible words, focus rings that are
  not clipped, keyboard and reduced-motion paths for ticket-club's envelope
  and tickets, Bottega's menu focus handling and focusable code blocks in
  every article. The core 404 page's text now meets 4.5:1.
- Stack: one palette of `--st-*` tokens and an `appearance` option (`light`,
  `dark` or `auto`, light by default) with a dark page drawn in CSS only;
  a clearer contact form. Pond follows the system theme and colours the
  browser.
- ticket-club builds again: the sitemap read every template page module to
  learn its address. Page addresses are now published as data in
  `template.generated.ts`.
- QA: `npm run qa:templates` builds every template with the demo profile and
  checks its pages answer, render without JavaScript, have no sideways
  scrolling at 360–1440 px, raise no console errors and pass axe's serious
  and critical WCAG rules. CI runs it as the `templates` job, part of
  `validate`.
- Tavola: a long price (a glass and a bottle) moves under the dish on phones
  and breaks between sizes instead of widening the menu page; the contact
  band's quieter text is mixed with the band and meets 4.5:1 on every
  palette.
- Visual comparison logs where a failing region changed (the rectangle that
  holds its changed pixels) and, when it passes, the region closest to the
  pixel budget, so a failure can be located from the CI log alone.
- CLI and Studio: `npm run folio -- --help` and per-mistake messages that
  suggest the closest command, template or plugin; Studio tabs follow the
  keyboard tab pattern, its status bar can be dismissed and its start-up
  errors name the problem.
- Plugins ask which page they are on without the language prefix
  (`usePagePath()`): a map or badge set to the home page shows on every
  language's home page, and in the prerendered HTML too, where the page sees
  its `/it` route rather than the address the browser shows. The launcher's
  home and page links stay in the page's language and mark the current page
  in any language.
- Notice bar plugin (`notice`): a line above the header for news with dates,
  such as holiday closures or special opening hours. Each notice shows from
  its first to its last day in the site's time zone, checked again in the
  browser so it needs no rebuild; visitors can close it. It uses the new
  `site.top` slot, which Tavola and Atelier offer.
- Links in the profile and in plugin options may point to the template's and
  plugins' pages and to what an enabled plugin opens in place (`#book`,
  `#contact-form`, `#cookies`); the content build rejected them before.
- Motion a visitor can stop (WCAG 2.2.2): Pond's navigation has a button
  that holds the koi still, remembered on that device; Classic's project
  carousels stop turning once someone uses their arrows or dots, and show
  their arrows while keyboard focus is inside them.
- Locanda, a template for B&Bs, guesthouses, agriturismi and small hotels:
  the rooms with guests, beds, size, features and price, on the home page and
  on a rooms page with a link to ask for each room; what the house offers,
  with icons; arrival and departure times and house notes; places nearby,
  guests' words and questions (also as schema.org `FAQPage`). Search engines
  get the chosen lodging type with its check-in and check-out times,
  amenities and rooms. The footer shows the VAT number and the national and
  regional codes (CIN, CIR) Italian accommodation must display. Three
  palettes and Italian, English and Chinese wording.
- Booking requests for stays (`kind: "stay"`): arrival and departure days,
  guests and, optionally, the room, with the shortest and longest stay and
  closed nights checked before sending. Pages load only the booking button's
  word; the form's wording loads with the form.
- Plugin forms: fields side by side keep their own height when one shows a
  message.
- Code scanning: Ticket Club's no-JavaScript ticket links use the authored
  addresses, never a visitor's stored ones; the codemods and the extension API
  record read a file once instead of checking for it first.

## 1.5.3 — 2026-12-11

- Plugins can read the site's facts: `PluginContext` gains `site` (name,
  origin, locale, time zone, contacts and the store's locations with their
  opening hours) and `capabilities`, built in one place,
  `src/core/plugin-context.ts`, for the layout, plugin pages and articles
  ([docs/PLUGINS.md](docs/PLUGINS.md)).
- Plugin capabilities: a manifest may declare `provides`, such as
  `["consent"]`; at most one enabled plugin provides each one, and the
  generated `plugin-capabilities.generated.ts` tells every plugin whether it
  is there.
- Consent store: `src/core/consent.ts` keeps the visitor's choice for
  `analytics`, `media` and `marketing` with a policy version and an expiry;
  plugins read it with `useConsent`.
- Opening hours are shared: Bottega's hours and status logic moved to
  `src/lib/opening-hours/`, with a new `schedule` module for the dates and
  times a booking form can offer. Bottega's output is unchanged.
- Languages: a profile can list more languages in `site.languages`, each
  translated by `content/translations/<locale>.json`. Publication merges each
  translation onto the profile, checks it like the profile itself and fails
  on missing text, unknown keys or changed settings; drafts are checked but
  not published. `npm run folio -- languages`, `language add` and
  `language publish` manage them ([docs/LANGUAGES.md](docs/LANGUAGES.md)).
- Studio edits content: a Content section lists the profile's blocks, edits
  one as JSON and saves it through the same validation and atomic publish as
  the rest of Studio; a save made against an older copy of the file is
  refused, and schema errors are shown per field (`npm run studio`).
- Security headers: plugin CSP sources must be exact HTTPS origins, and
  `securityHeaders()` refuses wildcards or separators as a last check.
  Cloudflare's generated `_headers` gives static files the same CSP, HSTS,
  nosniff and frame headers as pages.
- Comments: the sign-in token Waline returns in the address (and Giscus's
  session parameter) is removed as soon as the discussion starts.
- CI and tooling: the personal boundary check sees files renamed into
  profile-owned folders and runs for docs-only PRs into `personal`; scripts
  run through a symlinked or `subst` path no longer exit 0 without running;
  every `qa/*.test.mjs` must be in a script; deploys run in a `production`
  environment; npm and npx run without a shell; stale project and resume
  locks are taken over safely; local servers bind to loopback only.
- Dependencies: Next.js 16.5.0 and `eslint-config-next` 16.5.0, ESLint 10.16,
  js-yaml 4.3.3, lenis 1.3.30, `@opennextjs/cloudflare` 1.20.20, wrangler
  4.171.0, prettier 3.10.2, cross-spawn 7.1.2 and `actions/setup-node` 7.2.0.
  Three plugins bundled by `eslint-config-next` do not list ESLint 10 as a
  peer yet; `overrides` point them at the project's ESLint.
- QA: the base page bundle budget is 265 KB of JavaScript (was 260 KB).
  Next.js 16.5's runtime adds about 2.5 KB gzip to every page; the site's
  own chunks did not grow.
- Docs: [docs/ROADMAP.md](docs/ROADMAP.md) records the current state, the
  gaps against the project's purpose and the priorities. The README
  describes FolioWeave as a website framework for individuals and small
  businesses.

## 1.5.2 — 2026-12-07

- Dependencies: glob 14, `@opennextjs/cloudflare` 1.20.19, wrangler 4.169.1,
  lenis 1.3.29, sharp 0.35.6, `@types/node` 24.19.4 and `@types/react` 19.3.3,
  with the lockfile refreshed. No change to the site.
- Contributor docs: three agent rules that repeated other places are dropped
  from `AGENTS.md` and the portfolio-content skill.

## 1.5.1 — 2026-11-30

- QA: a screenshot region is saved once two captures 250 ms apart match
  (at most 4 s), instead of after a fixed wait. Card reveals still fade in
  under reduced motion and the navigation's springs follow the scroll, so a
  slow runner could photograph either mid-way and fail the pixel budget.
- QA: each runtime-budget visit has a 3-minute watchdog. A page that stops
  producing frames is closed and measured again once, with a warning; a
  second hang fails and names the step, instead of holding the job until
  its 25-minute limit.

## 1.5.0 — 2026-11-30

- Deploy from GitHub Actions: `.github/workflows/deploy.yml` publishes
  `personal` to Cloudflare or Firebase once CI has passed on it, or by hand.
  A repository turns it on with the `DEPLOY_PROVIDER` variable and the
  host's token as a secret; without them it does nothing
  ([docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)).

## 1.4.1 — 2026-11-29

- QA: the hero brand check counts only the brands that link to a Work card.
  A brand with its own `href` (added in 1.4.0) is a link too, so a profile
  with one failed the check although the page was right.

## 1.4.0 — 2026-11-29

- Stack, Pond and Ticket Club are the author's templates again, exactly as
  they were in 1.2.0. The 1.3.0 rebuilds replaced them with designs nobody
  asked for (a pile of paper, a garden pond, a box office) and are removed.
- Refract Light and Dark have their aircraft-carrier 404 page back, as the
  author asked; 1.3.0 had removed it.
- Pond no longer draws an ink drop of its own: the ink drop is the launcher
  plugin, the same on every page. The template's copy duplicated it.
- Ticket Club's letter has its second page back: the golden ticket and its
  hole punch, as in the author's original, left out when the template was
  first brought in.
- Stack has the original's song card and signature back: a track as a card in
  the personal section (`song`) and the author's signature written stroke by
  stroke above the closing note (`signature`).
- Pond's navigation links are 24px-high targets for a finger without moving.
- Ticket Club's hole punch: the returned invitation can be punched from the
  keyboard too (a "Punch a hole in the invitation" button that shows when it
  has focus); `onPhase("ticket")` is called once per registration, not twice;
  and a new `image` starts the punch over as a whole instead of leaving the
  "You're going" button on a fresh invitation.
- A hero brand can link outside the site: `href` (an `https://` address,
  such as an employer's page) opens it in a new tab, in Classic, Pond and
  Stack. A brand takes `project` or `href`, not both.
- Cloudflare: `@opennextjs/cloudflare` 1.20.18 and the matching `wrangler`.

## 1.3.2 — 2026-11-20

- Cloudflare: optimised images (`/_next/image`) are cached as Next caches
  them, four hours and then revalidated. The adapter sent no `Cache-Control`
  for them, so every visit downloaded each optimised image again (about
  1.4 MB on a phone for the author's home page). The Worker entry is now
  `cloudflare-worker.mjs`, which wraps the adapter's Worker.
- CI: the browser jobs keep every system package they install in their cache;
  on ubuntu-26.04 the cache held 16 of about 190, so a slow package mirror
  could run a job into its timeout.

## 1.3.1 — 2026-11-20

- Cloudflare: Next's content-hashed build output (`/_next/static/`) is cached
  for a year, as on Vercel and Firebase. Workers served it with
  `max-age=0, must-revalidate`, so every visit asked again for every script
  and stylesheet.
- Stack: small typed labels that fell under the 4.5:1 contrast WCAG AA asks
  for are one ink darker: the dates and numbers in the deck's index and the
  footer on the bare desk, the place on the calling card and the numbers on
  the contents sheet. The "Now" stamp is printed at full ink.
- Pond: the links under the pond are 24px high to a finger (WCAG 2.5.8)
  without moving their text.
- Ticket Club: each stub's spoken name starts with the words it shows, so
  voice control finds it by them (WCAG 2.5.3).
- Classic: the portrait button's name starts with the caption it shows, the
  brand icon beside its name is decorative, the weather in the menu bar is
  read with its city, and the photo strip is a named region the keyboard can
  reach and scroll, with the cards' focus ring.
- Dependencies: the copy of `minimatch` that `glob` brought in is 11.0.5,
  which closes its denial-of-service advisory (pattern
  amplification).

## 1.3.0 — 2026-11-20

- Stack, rebuilt: one person's pile of paper on a desk. A calling card with
  divider-card tabs as the navigation, the portraits as clipped prints, the
  story typed on a ruled card, the timeline as index cards and every project
  as a mounted board in one deck. Manifest 2.0.0: `camera` and `ending` keep
  their meaning; the labels that were dropped are listed in
  [docs/UPGRADING.md](docs/UPGRADING.md).
- Pond, redesigned: a garden pond seen from above. The home page is the whole
  pond, with koi to feed, lily pads to move and a day/night switch (the moon
  on the water at night); the other pages open on a band of the same water.
  Work shows each project as its own koi in a viewing bowl, photographs
  surface as they scroll in and open over the water, and articles are set in
  Newsreader. The scene is rendered on the server and shows without
  JavaScript; the canvas pauses off screen and in hidden tabs. Its settings
  stay valid, and a new `time` setting chooses day, night or the system's.
- Ticket Club, rebuilt: a box office for one person, printed in red and black
  on warm paper. A roll of admission tickets, one per link, each with a
  scannable QR stub that tears off to copy the link (by pointer or keyboard),
  and a kraft envelope whose letter is the author's story. Manifest 2.0.0:
  `tickets` takes up to six, `stock` and `editionPath` are new, and the
  dropped labels are listed in [docs/UPGRADING.md](docs/UPGRADING.md).
- Refract: the aircraft-carrier 404 that came with 1.2.0 is gone, and Refract
  Light and Dark use the site's own 404 again. The writing pages use the
  RefractDIN typeface of the home page; their stylesheet named a family that
  was never loaded, so they showed Helvetica or Arial.
- Bottega: the "open now" line skips public holidays when it names the next
  opening (on the evening of 24 December it no longer says "tomorrow at
  09:00"), and Easter Monday is an Italian holiday.
- Classic, Refract and Bottega: about 1,350 lines of CSS and code that nothing
  rendered are removed, with no visible change.
- Assets: 33 font files from the original Classic site that no page loaded
  (about 800 KB, among them Google Sans and Satoshi, whose licences do not
  allow redistribution) are removed from `public/fonts`.

## 1.2.1 — 2026-11-20

- Tool launcher: its links no longer prefetch while the fan is closed; the
  pages load when the fan opens. A tool page's fonts and code (EmojiCut brings
  about 100 KB of CJK font rules) stay off every page that shows the launcher.
- Plugins may declare a `budget` (gzip bytes of JS and CSS they add to each
  page). The page bundle budget grows by the budgets of the plugins a profile
  enables, and a new test holds every plugin to its own. Music (24,000 / 8,000,
  as before), the launcher (14,000 / 2,000) and the badge (9,000 / 2,000)
  declare theirs.
- Tests: the plugin check turns off every plugin the profile has on before it
  expects a page without plugins, so an author's profile with more plugins
  passes it.

## 1.2.0 — 2026-11-20

- Templates: Stack, Pond, Ticket Club and the store template Bottega, driven
  by the profile. A template may bring its own 404 view and its own pages,
  published only when their data exists; Refract Light and Dark get the
  carrier 404.
- Profile: an optional `store` block for shops (locations, hours, catalog,
  services); `site.contact` is optional and the resume is required only while
  it is shown; template `requires` may name a dotted path such as
  `site.contact`; `seo.title` may replace the generated title.
- Plugins: EmojiCut (sticker cutting, and AI design with the visitor's own
  key), the tool launcher that fans out to plugin pages, and the work badge,
  a 3D lanyard with one or more cards that can each be taken, swung and
  flipped. A plugin may add a page under `/tools` or an action opened in place.
- Hosting: the profile's `deployment` block lists Vercel, Cloudflare (OpenNext
  Workers) and Firebase (static export) side by side, built with
  `npm run deploy -- <provider> [--apply]`; `deployment.redirects` keeps a
  replaced site's old addresses working on every host. Live route handlers
  are `route.server.ts` and are left out of static exports.
- Tooling: `preview:template` runs any template on any profile in a sandbox,
  Studio shows the templates as a gallery, and QA follows the selected
  template instead of assuming Classic.
- Dependencies: Next.js 16.4.6, fast-xml-parser 5.12.1, prettier 3.10.1.

## 1.1.5 — 2026-11-06

- Tooling: the lint toolchain's `minimatch` is pinned to 11.0.5, which fixes
  the globparts denial-of-service advisory (GHSA-g3hv-75wg-m249). The site
  itself never ships it.

## 1.1.4 — 2026-11-06

- Classic: on screens up to 768px the About view toggle spans the text column
  as three equal segments instead of sitting against the right edge.

## 1.1.3 — 2026-10-31

- Classic: on screens up to 900px the floating Home button is a 56px circle,
  the same size as the collapsed music record and on the same right edge, with
  a 12px gap between them.

## 1.1.2 — 2026-10-27

- Tests: the extension browser check drops hero brand links when it removes
  the projects, so a profile whose hero links to a Work project passes it.

## 1.1.1 — 2026-10-27

- Tests: the disabled-content test drops hero brand links along with the
  projects, so a profile whose hero links to a Work project passes
  `npm run check`.

## 1.1.0 — 2026-10-27

- Hero brand segments accept `project`: the brand becomes a link that scrolls
  to that Work project (Classic). A brand pointing at a missing or disabled
  project fails the content build.
- TL;DR: a highlighted word reads like the rest of the summary instead of
  turning grey.
- Authoring guidance: copy that stays true after the next update, and About
  story `strong` sentences that work as the TL;DR on their own.

## 1.0.0 — 2026-10-27

The first tagged release.

- Three templates — Classic, Refract Light and Refract Dark — chosen in
  `npm run personalize` and switched with `npm run folio -- template use <id>`.
- New templates start from `npm run folio -- template create <id>`.
- Music and comments plugins, mounted through template slots.
- An atomic, validated content pipeline for the profile, media, Markdown blog
  and routes.
- One-source resume: JSON rendered to a one-page tagged PDF and the printer
  preview, with an optional Word copy offered in the preview.
- Classic: scroll reveals and on-screen openings after its reference design, a
  scroll cue, app screenshots as a row of screens, and a reading preview of the
  printed resume.
- QA across Chromium, Firefox and WebKit, Windows visual baselines, and CI that
  caches its browsers.

<!-- site-names: keep: this page names the files as they were before. -->

# Upgrading FolioWeave

Treat upgrades as code integration, not as replacement of author content.

## Extension API imports

Templates and plugins depend on the core only through the public extension
API ([EXTENSION-API.md](EXTENSION-API.md)). Contract types come from
`@/extension` instead of `@/core/contracts`, and the consent, analytics and
floating-surface services moved from `src/core/` to `@/extension/consent`,
`@/extension/analytics` and `@/extension/floating-surfaces`. `npm run lint`
names each import that still reaches into `src/core/`. A fork or site
repository with its own templates or plugins can move them with
`node scripts/codemods/extension-imports.mjs` (`--dry-run` lists the files
first). Manifests keep `apiVersion: 1`.

## Content blocks

Profiles need no change. The schema is now composed: the core fields are in
`src/core/profile.schema.json`, and `store`, `photography`, `footerBook` and
`interlude` are content blocks in `src/blocks/` and
`src/templates/classic/blocks/` ([CONTENT-BLOCKS.md](CONTENT-BLOCKS.md)).
`site.schema.json` is generated from them by `npm run plugins:generate`,
and `npm run plugins:check` fails while it is stale, so a fork that edited it
moves the change to the core schema or to a block. Templates read blocks from
`context.blocks`; `context.store`, `context.photography` and
`context.closingQuote` still work.

## Template and plugin API 1

No author migration is required: a missing `template` selects Classic, and missing `plugins` enables none. Rebuild after integrating shared code to generate `template.generated.ts`, the per-view `template-*.generated.ts` and per-slot `plugins-*.generated.tsx` entries, and `security.generated.json` together with content. These files are profile-derived outputs, never hand-edited. CLI template switching retains each template's settings and all author content. Before renaming a commented Markdown file, pin its frontmatter `id` to its old slug.

Build commands changed with this API. `npm run build` publishes and validates
content and compiles the site; it no longer runs the repository's test suites or
the branch boundary. `npm run check` runs those before the build and is what CI
uses. `npm run content:check` is the read-only content validation on its own.
A deployment that called `npm run build` needs no change.

Refract's `continentalDrift` option applies to every project chapter when
`true`; set `"first"` to keep it to the first. The separation now follows the
scroll position instead of playing on a timer. Refract no longer turns a GitHub
social link into the hero tile: the tile is the `featuredLink` option, and is
absent without it. The menu's foot now shows that tile in whichever state it
is in, so a tile with no `href` appears there as the placeholder; remove the
option to remove both.

The music plugin (1.2.0) accepts `autoplay`, off by default, and no longer
prints "Open" or "Close" over the record under the pointer. From 1.3.0 a local
track that names no `cover` shows the cover embedded in its MP3, FLAC or M4A
file, if it has one; a track that already names a `cover` is unchanged.
Existing options need no change.

## Languages: pages under `src/app/[language]/`

Every page now lives under `src/app/[language]/` so that a site can publish
more than one language ([LANGUAGES.md](LANGUAGES.md)). A site with one
language keeps every address and renders the same pages. A fork with its own
hand-authored pages moves them:

- `src/app/<path>/page.tsx` becomes `src/app/[language]/<path>/page.tsx`
  (demo pages: `src/app/[language]/(demo)/<path>/page.tsx`); `routes.json` is
  unchanged.
- The page function is `async` and its first statement is
  `await requirePublishedRoute("/<path>")`. The route contract rejects the old
  form.
- Code that read `siteConfig.identity.locale` to render a page reads the
  page's language from `await getTemplateContext()` (`context.language`).
  Plugin slots and pages get it as `context.locale` with no change.

`npm run content:build` writes `src/site/languages.generated.json` and
`src/site/language-menu.generated.tsx` with the other profile-derived
files.

## HSTS: subdomains and preload are opt-in

`Strict-Transport-Security` used to carry `includeSubDomains; preload` on every
site. It now covers only the site's own host, for the same two years, unless
the profile says otherwise. A site that relied on the old value, above all one
whose domain is on the browsers' preload list, keeps it with:

```json
"deployment": { "hsts": { "includeSubDomains": true, "preload": true } }
```

A preloaded domain whose header drops `preload` can be removed from the list.
See [DEPLOYMENT.md](DEPLOYMENT.md#https-only-hsts).

## Same repository: update `personal` from `main`

In the maintained FolioWeave repository, shared implementation lands on `main`
and the public personal site lives on `personal`. The personal branch owns these
author paths:

```text
site.json
content/assets/portfolio/
content/blogs/
content/resume/
qa/baselines/personal/
```

Generated files and `public/portfolio/` are outputs, not conflict-resolution
sources.

Before an upgrade:

```bash
git status
git fetch origin
git switch -c sync/main personal
git merge origin/main
```

`personal` is protected, so the sync lands through a pull request once
`validate` and `visual-regression` pass.

Keep a normal backup branch before a large integration. Preserve the intent of
the author-owned files when conflicts occur. If `site.schema.json` changed,
do not blindly choose either side of `site.json`; adapt the personal profile
to the new schema deliberately, then regenerate:

```bash
npm run content:build
npm run content:check
```

If `content:check` reports a stale resume, the shared resume template changed:
run `npm run resume:build`, review the regenerated PDF and preview, and commit
them with the sync.

## Fork or downstream repository

A site made with `npm run folio -- site create` upgrades with
`npm run folio -- site upgrade` ([SITES.md](SITES.md)). For a fork made by
hand, add the canonical project as an upstream remote if needed:

```bash
git remote add upstream https://github.com/OWNER/folioweave.git
git fetch upstream
git merge upstream/main
```

Resolve shared-code conflicts while preserving your author inputs, regenerate the
publication outputs, and run the release validation suite.

## Dependency upgrades

Keep framework-sensitive upgrades isolated so a failed check identifies one cause:

- update `next` and `eslint-config-next` together;
- keep Framer Motion free of transitive `motion-dom`/`motion-utils` overrides so its declared compatible versions can resolve normally;
- review Lucide minor releases separately because icon/package changes can alter both pixels and route bundle composition;
- treat React/React DOM minor releases as reviewed migrations when they change bundle/runtime behavior rather than folding them into unrelated dependency updates;
- treat Playwright minor releases as visual-environment migrations because they can change the pinned browser version recorded by visual baselines.

Patch-level React and Playwright updates can still be automated when the existing contracts pass.

## Validate the result

Run:

```bash
npm run check
npm run audit:prod
```

`check` includes the branch boundary. After integrating shared UI or runtime
changes, also run the suites in [COMMANDS.md](COMMANDS.md) that your system can
(`qa:maintainer` compares against Windows baselines), or let the pull request's
`validate` and `visual-regression` checks run them. Review the site locally
before deploying.

## Visual compatibility

An upstream refactor is not permission to accept a changed visual. If visual
comparison fails:

1. identify the exact component and breakpoint;
2. determine whether the old visual was actually wrong;
3. fix accidental drift;
4. update only reviewed baseline files for intentional changes.

Never refresh the entire baseline set merely because an upgrade changed rendering.

## Generated-output conflicts

Do not hand-merge:

```text
src/site/*.generated.ts
src/site/*.generated.tsx
src/site/*.generated.json
src/blog/*.generated.ts
public/portfolio/
```

Resolve the author inputs first, then run `npm run content:build`.

## Profile format changes

A release that changes what a profile may contain ships a migration in
`src/core/migrations.mjs`. After merging such a release, run:

```bash
npm run folio -- upgrade --dry-run
npm run folio -- upgrade
```

It applies the pending migrations to `site.json`, validates the result and
regenerates the publication. Review the profile diff and commit it with the
generated files. Until then `npm run content:build` fails and names the
migrations it needs.

`retire-example-routes` removes `features.demoRoutes`,
`site.navigation[].demoOnly` and `seo.caseStudiesDescription`, which the
retired example case-study pages used.

## Site names

The profile and its code no longer say "portfolio":

| Before                                   | Now                           |
| ---------------------------------------- | ----------------------------- |
| `portfolio.json`                         | `site.json`                   |
| `portfolio.schema.json`                  | `site.schema.json`            |
| `governance/demo-portfolio.json`         | `governance/demo-site.json`   |
| `src/portfolio/`, `@/portfolio`          | `src/site/`, `@/site`         |
| `PortfolioConfig`, `Portfolio*` types    | `SiteProfile`, `Site*`        |
| `portfolio` export, `publishedPortfolio` | `profile`, `publishedProfile` |

Published URLs (`/portfolio/...`) and author media (`content/assets/portfolio/`)
keep their names, so links and caches stay valid.

- **Profile.** Merging the release usually moves your profile to `site.json`
  by itself (Git follows the rename). If `portfolio.json` is still there,
  `npm run content:build` says so and `npm run folio -- upgrade` renames it;
  `upgrade` also points `$schema` at `site.schema.json`.
- **Your own code** (a fork with its own templates, plugins or scripts):
  `node scripts/codemods/site-names.mjs --dry-run` lists what it would change,
  and without `--dry-run` it moves the files with Git and rewrites the
  references. Then run `npm run plugins:generate` and `npm run content:build`
  and review the diff. Running it again changes nothing.

## Example profile changes

The reusable starter may update `governance/demo-site.json` and the
generated artwork in `public/assets/showcase/`. A personal profile never
references either, so `personal` takes those changes without conflicts.

See [REPOSITORY-MODEL.md](REPOSITORY-MODEL.md) for branch ownership and the
shared-change workflow.

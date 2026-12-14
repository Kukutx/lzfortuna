# Commands

Everything runs through `npm run`. Most people need only the first table.

## Making your site

| Command                               | What it does                                                                                                                                                                                                                                                       |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `npm run dev`                         | Local development. Content, assets, posts and the schema are rebuilt as you save.                                                                                                                                                                                  |
| `npm run build`                       | Publishes and validates your content, then builds the production site. If it passes, the site is deployable.                                                                                                                                                       |
| `npm run personalize`                 | The guided setup: identity, links, location, a clean start, template and plugins. `-- --defaults` asks nothing; `npm run folio -- setup [--defaults]` is the same wizard. Answers can also come one per line from a file (`npm run folio -- setup < answers.txt`). |
| `npm run folio -- templates`          | Lists the templates and marks the active one.                                                                                                                                                                                                                      |
| `npm run folio -- template use <id>`  | Switches template. `--options file.json` sets its options; `--sample` starts a store template from its sample content where the profile lacks what it needs; `--dry-run` only validates.                                                                           |
| `npm run folio -- plugins`            | Lists the plugins and marks the enabled ones.                                                                                                                                                                                                                      |
| `npm run folio -- plugin enable <id>` | Enables a plugin (`--options file.json`); `plugin disable <id>` turns it off.                                                                                                                                                                                      |
| `npm run folio -- languages`          | Lists the site's languages with how much of each translation is missing or still worded as in the default language ([LANGUAGES.md](LANGUAGES.md)).                                                                                                                 |
| `npm run folio -- language add <id>`  | Adds a draft language and writes its translation file with the current wording; `language publish <id>` publishes it once nothing is missing.                                                                                                                      |
| `npm run folio -- doctor`             | Checks the selected template, plugins and published content without building. `--json` (also on `templates` and `plugins`) prints machine-readable output.                                                                                                         |
| `npm run folio -- upgrade`            | Brings an older profile to the current format (renames, retired fields) after a FolioWeave update; `--dry-run` lists the steps ([UPGRADING.md](UPGRADING.md)).                                                                                                     |
| `npm run folio -- site create <dir>`  | Starts a new site repository from the latest release (`--tag vX.Y.Z` for another): `main` at the tag, `personal` for the site ([SITES.md](SITES.md)).                                                                                                              |
| `npm run folio -- site upgrade`       | In a site repository: moves `main` to the newest release (or `--tag`) and merges it into `personal`; `--dry-run` only reports.                                                                                                                                     |
| `npm run content:build`               | Publishes content and regenerates the profile-derived files after a manual edit; `dev` and `build` do this themselves.                                                                                                                                             |
| `npm run content:check`               | Validates content and generated output; faster than a build.                                                                                                                                                                                                       |
| `npm run resume:build`                | Renders the resume PDF and preview from `content/resume/resume.json`. `-- --adopt` takes over hand-made files once; `-- --force` renders again when nothing changed.                                                                                               |
| `npm run studio`                      | A local page to edit `site.json` block by block, preview it in any template and switch templates and plugins.                                                                                                                                                      |
| `npm run preview:template -- <id>`    | Previews a template with your profile (`--profile demo` for the sample) in a sandbox, without touching your files.                                                                                                                                                 |
| `npm run deploy`                      | Builds for the host in `deployment.provider`; `-- <host>` picks another listed host and `--apply` publishes it (DEPLOYMENT.md).                                                                                                                                    |

## Changing shared code

| Command                                           | What it does                                                                                                                                                                                                                             |
| ------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                   | The gate of CI's `check` job: lint, the branch boundary, the content test suites, then the build.                                                                                                                                        |
| `npm run typecheck`                               | TypeScript alone, without emitting.                                                                                                                                                                                                      |
| `npm run format:styles`                           | Formats the stylesheets under `src/` with Prettier.                                                                                                                                                                                      |
| `npm run qa:all`                                  | Classic's site suites against a production build: runtime budgets, functionality, media, fonts, bundle, lifecycle.                                                                                                                       |
| `npm run qa:refract`                              | Refract's scene and contract tests, then both styles in a browser. `-- --style=light` runs one; `--retain` keeps the built fixture and `--fixture=<path>` reuses it.                                                                     |
| `npm run qa:templates`                            | Builds every template with the demo profile and checks its pages: status codes, console errors, sideways scrolling, axe-core accessibility and text without JavaScript. `-- --template=<id>` runs one; `--keep` keeps the built sandbox. |
| `npm run qa:music-quality`, `npm run qa:comments` | The plugins: controller and option tests, the design sample, and isolated builds with each plugin enabled.                                                                                                                               |
| `npm run qa:maintainer`                           | `qa:all`, the fixture and profile suites, the visual comparison, all three browser engines and the plugin suites in one command. Not `check`, `audit:prod` or `qa:refract`.                                                              |
| `npm run qa:visual-compare`                       | Compares the home page with the approved baselines for this platform.                                                                                                                                                                    |
| `npm run qa:visual-baseline`                      | Captures new baselines. Review the images before committing them.                                                                                                                                                                        |
| `npm run qa:runtime`                              | Runtime budgets alone. Flags: `--reference` (CI's strict gate), `--diagnostic` or `--trace` (one sample, never fails), with `--motion=normal`, `--viewport=mobile`, `--profile=native`.                                                  |
| `npm run qa:boundary`                             | Checks that a personal branch differs from `main` only in profile-owned files, and that shared code does not depend on the examples.                                                                                                     |
| `npm run audit:prod`                              | `npm audit` for production dependencies.                                                                                                                                                                                                 |
| `npm run demo:deploy -- <classic\|light\|dark>`   | Uploads one public demo by hand. They also redeploy themselves on every push to `main`.                                                                                                                                                  |
| `npm run folio -- template create <id>`           | Scaffolds a new template under `src/templates/`.                                                                                                                                                                                         |
| `npm run folio -- block create <key>`             | Scaffolds a shared content block; add `--template <id>` for one that template owns ([CONTENT-BLOCKS.md](CONTENT-BLOCKS.md)).                                                                                                             |
| `npm run plugins:generate`                        | Regenerates plugin option types after editing a plugin manifest, and composes `site.schema.json` after editing the core schema or a content block.                                                                                       |
| `npm run api:record`                              | Records the public extension API in `qa/extension-api.json` after an intended change; `npm run lint` fails while the record is out of date ([EXTENSION-API.md](EXTENSION-API.md)).                                                       |

Pass flags after `--`, for example `npm run qa:runtime -- --diagnostic --viewport=mobile`.

The remaining scripts in `package.json` are the individual suites those commands
are built from (`qa:functionality`, `qa:media`, `qa:fonts` and so on), their
`:direct` forms, which expect a running server and are started for you by
`qa/run-with-server.mjs`, and a few single-purpose tools: `analyze` (bundle
report), `preview:comments` (a local comments service to try the plugin
against), `templates:previews` (recaptures each template's gallery picture
from the demo profile) and `qa:upstream` (checks the third-party endpoints the
site calls).

### What the suites need

- A production build. Every suite started through `qa/run-with-server.mjs`
  (`qa:all`, `qa:maintainer`, `qa:visual-compare`, `qa:visual-baseline`) serves
  the existing `.next` build and stops if there is none: run `npm run build` or
  `npm run check` first. `qa:refract`, `qa:templates`, `qa:visual-fixtures`,
  `qa:profiles` and the plugin suites build their own disposable fixtures.
- A browser. Most suites drive an installed Chrome, Edge or Chromium; set
  `CHROME_PATH` to choose one. `qa:visual-compare`, `qa:visual-baseline` and
  `resume:build` use the lockfile-pinned Chromium, and the cross-browser suite
  adds Firefox and WebKit:
  `node node_modules/playwright-core/cli.js install chromium firefox webkit`.
- Windows, for the visual comparison only. Baselines are captured per platform
  and the reviewed set is `win32`, so `qa:visual-compare`, and `qa:maintainer`
  with it, pass on Windows; elsewhere the `visual-regression` check on the pull
  request does the comparison.

`NEXT_BUILD_WORKERS` sets how many workers the production build uses (4 by
default).

## How CI uses them

A pull request runs seven suites side by side and one Windows job:

| Job                 | Runs                                                                      |
| ------------------- | ------------------------------------------------------------------------- |
| `check`             | `npm run check`, `npm run audit:prod`                                     |
| `site`              | `npm run qa:all` with the strict runtime gate                             |
| `fixtures`          | `npm run qa:visual-fixtures`, `npm run qa:profiles`                       |
| `extensions`        | `npm run qa:music-quality`, `npm run qa:comments`                         |
| `browsers`          | Chromium, Firefox and WebKit against the production build                 |
| `refract-templates` | `npm run qa:refract` for each style                                       |
| `templates`         | `npm run qa:templates`: every template, built and checked                 |
| `visual-regression` | `npm run qa:visual-compare` on Windows, where the baselines were captured |

`validate` passes only when the first seven did; it and `visual-regression` are
the two checks `main` and `personal` require. A change that touches only
documentation takes a fast path through every job.

The Linux jobs restore Playwright's browsers and the apt packages they need
from a cache, so a slow package mirror costs nothing once the cache is warm.
`Warm CI caches` fills it on `main` (when `main` moves, weekly as runner
images update, or by hand from the Actions tab), where every pull request can
read it.

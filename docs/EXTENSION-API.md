# Extension API

Templates and plugins depend on the core through one contract: the manifest
format, the extension points (views, pages and slots), the data they receive
and the modules under `src/extension/`. This page says what that contract
covers, how it is versioned and how parts of it are retired.

The current extension API version is **1**; the oldest version it still loads is **1**.

## What is public

| Import                          | Used by                                     | Contents                                                                                                                                                                                                |
| ------------------------------- | ------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `@/extension`                   | Templates and plugins, on server and client | Contract types: `TemplateModule`, `TemplateContext`, the view props (`LayoutProps`, `HomeProps` and so on), `TemplatePageModule`, `PluginProps`, `PluginContext`, `PluginSite`; `EXTENSION_API_VERSION` |
| `@/extension/consent`           | Plugins, in client components               | A visitor's consent: `useConsent`, `grantConsent`, and the calls a consent manager uses                                                                                                                 |
| `@/extension/analytics`         | Plugins and templates, in client components | `trackEvent(name, props)` for meaningful actions                                                                                                                                                        |
| `@/extension/floating-surfaces` | Plugins, in client components               | `useFloatingSurface` and the calls that keep floating controls apart                                                                                                                                    |

The rest of the contract is described where it is used:

- Template manifests, views and pages: [TEMPLATES.md](TEMPLATES.md).
- Plugin manifests, slots, pages, actions and options: [PLUGINS.md](PLUGINS.md).
- Content blocks a template requires: [CONTENT-BLOCKS.md](CONTENT-BLOCKS.md).
- The names of views and slots: `src/core/extension-points.json`.

Everything else under `src/` is internal. The bundled templates also use
shared building blocks from `src/components/`, `src/hooks/` and `src/lib/`.
Those may change in any release, so an extension that imports them works with
the FolioWeave release it was built against and may need changes after an
upgrade. Templates and plugins may not import `src/core/` at all: `npm run lint`
refuses it and names the public module to use instead.

## Versions

A manifest's `apiVersion` is the extension API version it was written for.

- **Additions keep the version.** A new optional context field, a new export,
  a new slot or a new optional manifest field is announced in the changelog
  and needs nothing from existing extensions.
- **Incompatible changes raise it.** Removing or renaming an export, a view, a
  slot or a manifest field, making something required, or changing a type so
  that existing code no longer compiles needs a new API version.
- **The previous version keeps loading for at least one release.** After a
  raise, `oldestSupported` in `src/core/extension-points.json` stays at the
  previous version and the core keeps what that version relies on. Such an
  extension loads with a warning from `npm run folio -- doctor`,
  `npm run folio -- templates` and `npm run folio -- plugins`.
- **A manifest from the future is refused.** One that names a newer version
  than the installed FolioWeave stops the build with a message to upgrade
  FolioWeave or use an older release of the extension. One older than
  `oldestSupported` stops it with a pointer to this page.

FolioWeave's own release numbers are separate: an API version can change in
any release, and the changelog says when it does.

## Deprecating and removing

Nothing in the public API disappears without a deprecation first.

1. Add an entry to `api.deprecations` in `src/core/extension-points.json`:

   ```json
   {
     "kind": "slot",
     "name": "site.footer",
     "since": "1.5.4",
     "removedIn": 2,
     "replacement": "Mount the plugin in site.floating instead."
   }
   ```

   `kind` is `slot`, `view`, `manifest-field` or `export`. An export is named
   by module and name, such as `src/extension/index.ts#StoreView`, and also
   gets a `@deprecated` JSDoc tag that names the replacement, so editors strike
   it through.

2. Say so in the changelog of the release that deprecates it.
3. While deprecated it keeps working. The commands above warn each extension
   that still uses it, with the replacement.
4. Remove it in the API version named by `removedIn`, in the same change that
   raises `api.version`.

## Checks

- `npm run lint` compares the public surface of `src/extension/` with its
  record, `qa/extension-api.json`, which lists every export as its declaration
  reads. After an intended change, run `npm run api:record` and commit the
  record with the change, so the review shows the API change. The command
  refuses to drop an export that is not deprecated and due for removal.
- `qa/extension-api.test.mjs` (part of `npm run content:test`) checks the
  record, the deprecation register, the version window, that bundled
  extensions use the current version without warnings, and that this page
  states the version the code implements.
- `qa/platform.test.mjs` checks the import boundary.

## Raising the API version

1. In `src/core/extension-points.json`, raise `api.version`; leave
   `oldestSupported` at the previous version for the overlap.
2. Remove what the register schedules for the new version and its entries;
   keep what the previous version needs while it is still supported.
3. Raise `apiVersion` in the bundled manifests and in the scaffolds, which
   read it from `extension-points.json`.
4. Run `npm run api:record`, update the version line at the top of this page,
   and describe the changes for extension authors in the changelog and in
   [UPGRADING.md](UPGRADING.md).

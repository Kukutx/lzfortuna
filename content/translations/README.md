# Translations

One `<locale>.json` file per additional language listed in `site.languages`,
such as `it-IT.json` or `zh-CN.json`. Each repeats the parts of
`site.json` whose wording changes; everything it leaves out is shared
with the default language.

Start one with `npm run folio -- language add <locale>` and check coverage
with `npm run folio -- languages`. The rules are in
[docs/LANGUAGES.md](../../docs/LANGUAGES.md).

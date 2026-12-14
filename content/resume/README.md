# Resume source

`resume.json` in this folder is the single source for the resume PDF and for the
sheet shown by the resume printer. It is optional: a profile can instead ship
its own hand-made files under `content/assets/portfolio/`.

## Start one

1. Point `site.json > site.resume` at the two files the build should
   write. They must be author assets under `/portfolio/`, and the preview must
   be PNG, JPEG or WebP:

   ```json
   {
     "site": {
       "resume": {
         "image": "/portfolio/resume/resume.png",
         "pdf": "/portfolio/resume/resume.pdf",
         "downloadName": "Resume.pdf"
       }
     }
   }
   ```

2. Create the source and render it:

   ```bash
   cp content/resume/resume.example.json content/resume/resume.json
   npm run resume:build
   ```

3. Commit `resume.json`, `resume.lock.json` and both generated files together.

If those two paths already hold files you made by hand, the build refuses to
touch them. Run `npm run resume:build -- --adopt` once to replace them with the
generated ones; after that they belong to the build.

## Keeping it current

Edit `resume.json` and run `npm run resume:build`. While `npm run dev` is
running, saving the file rebuilds the PDF and preview for you.

`resume.lock.json` records which source and template the committed files were
rendered from. `npm run content:check`, and therefore every production build,
fails when the source, the template or `site.resume` changed without a new
build, or when the lock and outputs were committed without the source. A stale
resume cannot be deployed.

The build renders only when the committed files are stale. A PDF records its
creation time, so rendering an unchanged source would only produce a different
file with the same content; `npm run resume:build -- --force` does that on
purpose, for example after a browser update.

## Format

`resume.schema.json` documents every field and gives editors autocomplete
through the `$schema` line. In short:

- `lang`, `name`, optional `headline`, `contact` and `links` form the masthead.
- `sections` are rendered in order. Each one is `text` (paragraphs), `entries`
  (titled items with an optional link, subtitle, date, badge, meta line and
  bullets) or `facts` (label and value rows, for skills or languages).
- Text accepts two inline marks: `**bold**` and `[label](https://…)`. Write `\*`
  for a literal asterisk. Links must be `https`, `http`, `mailto` or `tel`.
- Optional `density`: `regular` (the default) or `compact`, which tightens the
  space between sections, entries and lines so a fuller resume still fits one
  page. Type sizes stay the same, and the bottom margin stays printable.
- Optional `footnote`: a small closing line after the last section, such as
  the data-processing consent an Italian CV carries.

The source must be named exactly `resume.json`. A differently cased name, or a
lock left behind without its source, fails the check instead of being read on
one operating system and silently skipped on another.

The resume is one A4 page. Content that does not fit, downwards or past the
right margin, fails the build and says by how much, instead of silently
shrinking, clipping or spilling onto a second sheet.

## One resume everywhere

`resume.json` is the only resume. The PDF visitors download, the sheet the
printer shows and every copy sent with an application are the same document.
A profile that keeps the versions it sent out does so under
`content/resume/history/<date>/` (personal branches only), and each version is
that one resume in three formats:

- the PDF is a byte copy of the file `resume:build` wrote;
- the DOCX and the Markdown are conversions of `resume.json`, with the same
  text, links and order.

To offer the Word copy on the site as well, copy that DOCX to an author asset and
point `site.resume.docx` at it (for example `/portfolio/resume/resume.docx`).
The preview then shows Download DOCX next to Download PDF, saved under
`downloadName` with a `.docx` extension. Replace it whenever a new version is
archived, so it stays the same resume as the PDF.

To change the text, edit `resume.json`, rebuild, then archive the new build.
Versions from a finished year move to `history/archive/`.

## Rendering

`resume:build` uses the Chromium pinned by `playwright-core`
(`node node_modules/playwright-core/cli.js install chromium`) and requires Arial
or a metric-compatible face such as Liberation Sans. Text is laid out by glyph
advance width alone, so Latin text breaks identically on Windows, macOS and
Linux. Characters those fonts lack, such as CJK, fall back to the fonts of the
machine that runs the build.

The PDF is tagged, has an outline, and keeps its text layer in reading order
for screen readers and applicant tracking systems.

Everything in this folder is public once committed. Leave out anything you would
not publish on the site itself.

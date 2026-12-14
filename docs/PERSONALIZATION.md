# Personalizing FolioWeave

## Authoring workflow

Edit `site.json`, add original assets under `content/assets/portfolio/`,
write articles under `content/blogs/`, and optionally keep the resume source in
`content/resume/`. Browser URLs remain `/portfolio/...`.

```bash
npm ci
git switch -c personal
npm run personalize
npm run dev
```

`main` and `develop` keep the demo profile, so the wizard stops there and names
the branch to create. On `personal` its first run starts clean: the bundled demo
links to example routes that only those two branches publish, so it cannot be
kept. A clean start removes demo content from the author configuration, creates
neutral placeholders, and disables empty sections; it preserves existing source
files without publishing unreferenced ones. Later runs keep your content and
ask before clearing it.

The wizard updates identity, contact details and optional social links. Enter
keeps a value; `-` clears optional values. To set the weather and clock it looks the
city name up in Open-Meteo's geocoding service, the one network request the
wizard makes; without a match it keeps UTC or the coordinates you already had. `npm run personalize -- --defaults` accepts every
default without asking.

After manual edits:

```bash
npm run content:build
npm run content:check
```

Development and production builds invoke this pipeline automatically. `npm run dev` also watches the authoring inputs and atomically rebuilds valid content without restarting Next.js. Invalid edits leave the last valid generated output in place and print the validation error. Never edit
`public/portfolio/` or generated TypeScript: they are replaceable outputs.

## Configuration

- `site`: identity, origin, locale, location/time zone, contact, social links,
  navigation, resume and site icons. `site.languages` adds languages besides
  the default `site.identity.locale` ([LANGUAGES.md](LANGUAGES.md)).
- `features`: weather, about, work, photography and resume switches.
- `hero`: greetings, portraits, and rich-text role/summary segments. A brand
  segment with `project` set to a Work project id scrolls to that project when
  clicked; with `href` (an `https://` address, such as an employer's page) it
  opens that page in a new tab. A brand takes one of the two, not both.
- `about`: story paragraphs, gallery images and timeline items. Set
  `current: true` on at most one timeline item; the year is display content.
- `interlude`: transition headings, descriptions and mountain artwork. Used by
  Classic; like `photography` and `footerBook`, a profile for a template that
  does not render it may leave it out.
- `projects`: ordered project cards, actions and optional stories.
- `photography`: intro and ordered image/alt pairs.
- `blog`, `footerBook`, `seo`: editorial copy and metadata. `blog.heading` and `blog.intro` optionally provide an editorial visible heading/highlight treatment while `blog.title` remains the metadata title.
- `deployment`: the host `npm run deploy` publishes to and each host's
  settings, moved addresses (`redirects`) and how far HTTPS-only reaches
  (`hsts`). See [DEPLOYMENT.md](DEPLOYMENT.md).

Feature switches affect navigation, content serialization and asset publication.
They are not access controls for an independently deployed website.

Rich text uses `{ "text": "..." }` or
`{ "brand": { "name": "Studio", "icon": "/portfolio/profile/studio.svg" } }`.
Media entries use `{ "src": "/portfolio/photography/photo.webp", "alt": "..." }`.
Image dimensions are measured automatically; do not supply manual size fields.

## Projects

Each project has a unique `id`, `enabled`, name/copy and discriminated
`media.kind` (`image`, `carousel` or `screens`). `mobileTreatment` controls its
mobile presentation. An optional `story` can accompany any media kind.

Use `screens` for an app: list the screenshots exactly as the store shows them,
one plain screenshot per entry, not a composite. Every width shows the same
screens in the same order — three side by side where there is room, two on a
phone with the rest a swipe away. `frame` is `phone` (default) to draw a phone
around each screenshot, or `none` when the screenshots already include their
device or window.

Use `media.image.mobile` or a carousel slide's `mobile` for genuine alternate
artwork. Omit it when the same image works at every width. Actions link to HTTPS
destinations or registered internal pages. Add meaningful role, constraints and
outcomes to your own copy; never invent results to fill a template.

Disabling a project retains its author content and original files but removes it
from the client configuration and publication output.

## Articles

Create `content/blogs/my-post.md`:

```md
---
title: "My post"
date: "2026-09-08"
description: "A short summary."
---

## A section

Article body.
```

Optional frontmatter: `id`, `subtitle`, `cover`, `tags`, `draft`. Images must use
local paths. Drafts remain author content; their images are not published unless
another published item references the same file.

With `npm run dev` running, adding, editing or removing a Markdown file rebuilds the Blog publication automatically. Markdown creates routes, index entries, metadata and sitemap entries.
For interactive React articles, add metadata to `src/blog/custom-posts.json`,
register the page in `src/site/routes.json` and use its route guard.
A custom post is published while its page is registered; the content build generates the runtime index of the published ones.

## Resume

`content/resume/resume.json` is an optional single source for the resume. `npm run resume:build` renders it to the PDF and the preview image named by
`site.resume`, and records a fingerprint in `content/resume/resume.lock.json`.
`content:check` compares that fingerprint with the current source and template,
so an edited resume that was not rebuilt fails the build instead of shipping a
PDF that disagrees with the page. `npm run dev` rebuilds it when the source is
saved.

The document is one A4 page in a fixed, print-oriented design; overflowing
content is an error. The build replaces only files it produced, so adopting the
generator on a profile with hand-made resume files takes one explicit
`npm run resume:build -- --adopt`. Profiles that prefer a hand-made PDF simply
omit the source file. See [content/resume/README.md](../content/resume/README.md).

## Assets and validation

Keep originals in `content/assets/portfolio/`. Missing referenced files fail
validation, including references retained for disabled content. Unreferenced
originals are allowed and never copied to publication output.

The pipeline verifies schema, locale/time zone, routes, project IDs, actual image
metadata and output drift. Photography has a 2 MiB per-image limit; other
configured images have a 4 MiB limit. Publication output is regenerated under a
lock and rolled back on ordinary errors.

Replace placeholder social previews with your own raster artwork before public
promotion. Only use media you own or have permission to publish.

See [ARCHITECTURE.md](ARCHITECTURE.md), [REPOSITORY-MODEL.md](REPOSITORY-MODEL.md) and
[VISUAL-QA.md](VISUAL-QA.md) for implementation, privacy and verification contracts.

# FolioWeave

[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE) ![Node.js 24](https://img.shields.io/badge/node-24.x-339933.svg) ![Next.js 16](https://img.shields.io/badge/Next.js-16-000000.svg) ![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6.svg)

A **Next.js 16 website framework for individuals and small businesses**: selectable templates, shared plugins, a validated content pipeline and deployment.

FolioWeave brings several site designs into one application: the Classic and Refract portfolios, the one-page Stack, Pond and Ticket Club, Bottega for a small shop, Tavola for a restaurant, Atelier for a studio that works by appointment and Locanda for a B&B or guesthouse. A design is a template, a feature is a plugin a site turns on, and content stays apart from code; new kinds of site and new features are added as extensions. [docs/ROADMAP.md](docs/ROADMAP.md) has the current state and what comes next. Choose a template through the CLI, keep your profile and Markdown articles, and enable plugins such as music, comments or the work badge independently. Layout, motion, content publication, and extension contracts live in the reusable code; personal information and media stay in the authoring layer.

## Templates

| Template      | CLI id          | Design                                                                                             | Demo                                                     |
| ------------- | --------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| Classic       | `classic`       | Editorial portfolio with tactile objects, project stories, and photography                         | [Open demo](https://folioweave-classic.vercel.app)       |
| Refract Light | `refract-light` | White opening, contrasting dark sections, and a scroll-driven globe that separates and reforms     | [Open demo](https://folioweave-refract-light.vercel.app) |
| Refract Dark  | `refract-dark`  | Warm dark opening, light drawing stages, and the same globe narrative in a distinct palette        | [Open demo](https://folioweave-refract-dark.vercel.app)  |
| Stack         | `stack`         | One column: an avatar with a pile of portraits, experience, a fan of work and a chat-style contact | `npm run preview:template -- stack`                      |
| Pond          | `pond`          | One screen over an ASCII koi pond with a short intro, links and a light/dark switch                | `npm run preview:template -- pond`                       |
| Ticket Club   | `ticket-club`   | Links hang as tickets on a washing line; tear one off to copy it, and open a sealed letter         | `npm run preview:template -- ticket-club`                |
| Bottega       | `bottega`       | A small local shop: one-tap WhatsApp and call, locations, products and a services price list       | `npm run preview:template -- bottega`                    |
| Tavola        | `tavola`        | A restaurant or café: the menu with prices and EU allergens, open-now status, hours and booking    | `npm run preview:template -- tavola`                     |
| Atelier       | `atelier`       | A salon or studio by appointment: services and prices, the team, questions, hours and booking      | `npm run preview:template -- atelier`                    |
| Locanda       | `locanda`       | A B&B, guesthouse or small hotel: rooms with prices, amenities, arrival times, nearby places, CIN  | `npm run preview:template -- locanda`                    |

**In production:** [kukutx.vercel.app](https://kukutx.vercel.app) is the author's own portfolio, built with Classic from this repository's `personal` branch. The demos above use placeholder content; that site shows the template carrying real work.

Refract Light and Refract Dark are separate build-time choices. The published site has no style switcher. They share scene geometry and interaction code so fixes apply consistently to both designs. Read the [Refract guide](docs/REFRACT.md) for content mapping, settings, and asset credits.

To build your own design, `npm run folio -- template create <id>` scaffolds a template that already implements the shared contracts; [Template integration](docs/TEMPLATES.md) walks through it.

|                                                                      Classic                                                                       |                                                                     Refract Light                                                                      |                                                                       Refract Dark                                                                        |
| :------------------------------------------------------------------------------------------------------------------------------------------------: | :----------------------------------------------------------------------------------------------------------------------------------------------------: | :-------------------------------------------------------------------------------------------------------------------------------------------------------: |
| [![Classic desktop preview with an editorial opening and a tilted portrait print](docs/images/classic.png)](https://folioweave-classic.vercel.app) | [![Refract Light desktop preview with a white canvas and geometric globe](docs/images/refract-light.png)](https://folioweave-refract-light.vercel.app) | [![Refract Dark desktop preview with a warm dark canvas and illuminated globe](docs/images/refract-dark.png)](https://folioweave-refract-dark.vercel.app) |

## Start here

Requirements: Node.js 24 and npm.

```bash
npm ci
git switch -c personal
npm run personalize
npm run dev
```

`main` and `develop` keep the canonical demo, so your own profile lives on the `personal` branch.

`npm run personalize` asks for your identity, links and location, the template (any id from `npm run folio -- templates`) and the plugins. Switch template later with `npm run folio -- template use <id>`; your content and settings are kept. Classic remains the default for profiles without a template selection.

Open `http://localhost:3000`.

For the guided five-minute path, read [docs/QUICKSTART.md](docs/QUICKSTART.md).

## What you edit

Normal personalization uses three places, plus an optional resume source:

```text
site.json
content/assets/portfolio/
content/blogs/
content/resume/            optional
```

`site.json` owns identity, location, links, Hero/About copy, projects, photography order, resume, Blog presentation, SEO, and feature switches.

`content/assets/portfolio/` owns original author media. Browser URLs remain `/portfolio/...`.

`content/blogs/` owns Markdown posts.

`content/resume/resume.json`, when present, is the single source for the resume PDF and the printer preview; `npm run resume:build` renders both.

Do **not** edit `public/portfolio/`, `src/site/*.generated.*`, or `src/blog/posts.generated.ts`. They are validated publication output and are replaced by the content pipeline.

While `npm run dev` is running, valid changes to profile content, assets, Markdown, schema, custom-blog metadata, and the route registry are rebuilt automatically. Invalid content leaves the last valid generated output in place and prints the validation error.

## Highlights

- Ten CLI-selectable templates sharing one profile schema and publication pipeline; a template may bring its own pages and 404 view, published only when their data exists
- Independent plugins configured through the CLI: music, comments, the EmojiCut sticker page, a tool launcher and a 3D work badge; for businesses, cookie consent, privacy-friendly analytics, a contact form, booking requests, a map and a notice bar; a plugin may add a page under `/tools`
- Responsive portfolio for desktop, tablet, and mobile
- Data-driven projects, photography, About content, resume, links, and feature switches
- One-source resume: a JSON file rendered to the printer preview and a tagged PDF whose text extracts in reading order, with an optional Word copy to download
- Markdown Blog with automatic routes, index, tag pages, reading time, metadata, sitemap, and drafts
- Article outline, linkable section headings, and copyable code blocks
- Classic's editorial sections, camera, gallery/lightbox, and a resume printer whose printed sheet opens a reading preview
- Refract's Canvas globe, scroll-driven scene changes, chapter timeline, and light/dark design variants
- Server-first composition with focused client interaction islands
- Accessibility-minded keyboard/focus behavior and live reduced-motion support
- Atomic content publication with schema, route, asset, image, and link validation
- Runtime, bundle, browser, media, lifecycle, visual, and profile QA
- Chromium, Firefox, and WebKit release coverage
- Explicit reusable-core vs demo vs author-content boundaries

## Add content

### Project

Put source artwork under:

```text
content/assets/portfolio/projects/my-app/
```

then add the project to `site.json > projects`. Image dimensions are measured automatically. Projects support single images, carousels, mobile art direction, actions, badges, and an optional editorial story.

### Photography

Add originals under `content/assets/portfolio/photography/` and reference them in `site.json > photography.images`.

### Blog

Create `content/blogs/my-post.md`:

```md
---
title: "My post"
date: "2026-09-12"
description: "A short summary."
tags:
  - Engineering
draft: false
---

## A section

Normal Markdown.
```

It becomes `/blogs/my-post`. The Blog index appears automatically when at least one post is published. With local development already running, adding/removing the file updates the route without restarting Next.

### Resume

Point `site.json > site.resume` at two files under `/portfolio/resume/`, copy `content/resume/resume.example.json` to `content/resume/resume.json`, edit it, and run:

```bash
npm run resume:build
```

That writes the PDF and preview `site.resume` references. The build fails if they ever fall behind the source, so the published resume is always the current one. To offer a Word copy as well, point `site.resume.docx` at a `.docx` of the same resume; the preview then shows Download DOCX beside Download PDF. [content/resume/README.md](content/resume/README.md) has the details.

See [docs/RECIPES.md](docs/RECIPES.md) for copyable examples.

## Architecture

FolioWeave separates four concerns:

```text
Reusable core
  src/core/
  src/templates/
  src/plugins/
  src/components/
  src/config/
  src/content/
  src/hooks/
  src/lib/
  src/site/
  src/styles/

Example profile
  governance/demo-site.json
  public/assets/showcase/ (drawn by scripts/demo-art.mjs)

Author inputs
  site.json
  content/assets/portfolio/
  content/blogs/
  content/resume/

Generated publication
  public/portfolio/
  src/site/*.generated.ts
  src/blog/posts.generated.ts
```

FolioWeave shares one content and publication core across selectable templates. Each template implements the same layout, home, blog index, article, and tag-page contracts. Trusted local plugins add independent features through semantic slots. Use `npm run folio -- templates`, `npm run folio -- plugins`, and `npm run folio -- doctor`. See [Template integration](docs/TEMPLATES.md) and [Shared plugins](docs/PLUGINS.md).

Read [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) for the full contracts.

## Design philosophy

Each template owns its visual language. Classic uses editorial layouts and tactile software objects. Refract uses a continuous globe scene, layered geometry, and chapter-based scrolling. Shared content and extension contracts allow those designs to coexist without making their layouts identical.

An approved visual is treated as a compatibility contract. Refactors and performance work must not silently redesign it. Visual baseline updates require an understood, intentional change rather than “making tests green.”

See [docs/DESIGN-SYSTEM.md](docs/DESIGN-SYSTEM.md) and [docs/VISUAL-QA.md](docs/VISUAL-QA.md).

## Validation

Fast content validation:

```bash
npm run content:check
```

Production build, which publishes and validates your content first:

```bash
npm run build
```

That is everything a personal site needs. Maintainers changing shared code run the
full gate, which adds lint, the branch boundary and the content test suites:

```bash
npm run check
npm run audit:prod
```

Design-specific validation:

```bash
npm run qa:maintainer
npm run qa:refract
```

`qa:maintainer` exercises Classic's runtime budgets, interaction/accessibility, media health, bundle budgets, reusable fixtures, profile variants, visual regression, and Chromium/Firefox/WebKit. It runs against an existing Classic production build (`npm run build` first) and needs the pinned browsers; its visual comparison has reviewed baselines for Windows only, so on other systems run the suites it is made of and leave the comparison to CI. [docs/COMMANDS.md](docs/COMMANDS.md) lists both. `qa:refract` builds both Refract styles in isolated demo fixtures and checks their scene contracts and browser behavior. It does not replace your author profile. Each design has its own visual contract; passing one suite does not validate all templates.

## Deployment

FolioWeave uses standard Next.js deployment conventions. The profile's `deployment` block lists Vercel, Cloudflare (OpenNext Workers) and Firebase (static export) side by side; `npm run deploy -- <provider>` builds for one of them with its own address, and `--apply` publishes. `deployment.redirects` keeps a replaced site's old addresses working on every host.

Set `site.origin` in `site.json` to the canonical production URL before release, and validate the production build.

On Vercel, import the repository and set **Settings → Environments → Production → Branch Tracking** to `personal`. A new project tracks `main` by default, which publishes the bundled demo profile instead of yours. See [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md).

## Public repository and personal profile

FolioWeave uses one public repository. `main`/`develop` keep the reusable starter
and canonical demo clean, while `personal` carries the maintained public author
profile and its media. The branch split protects template ownership, not privacy.

Only commit material intended for public access; secrets and confidential content
must stay outside Git history. See
[docs/REPOSITORY-MODEL.md](docs/REPOSITORY-MODEL.md) for the shared-change,
personal-content, and downstream/fork workflow.

## Documentation

Start with the group that matches what you are doing; [docs/README.md](docs/README.md) says what each page answers.

**Making your site**

- [Five-minute quick start](docs/QUICKSTART.md)
- [Personalization reference](docs/PERSONALIZATION.md)
- [Common recipes](docs/RECIPES.md)
- [Deployment](docs/DEPLOYMENT.md)
- [Upgrading](docs/UPGRADING.md)
- [Commands](docs/COMMANDS.md)

**Choosing or building a design**

- [Selecting and integrating templates](docs/TEMPLATES.md)
- [Refract Light and Refract Dark](docs/REFRACT.md)
- [Music, comments and plugin development](docs/PLUGINS.md)
- [Extending FolioWeave](docs/EXTENDING.md)
- [Design system](docs/DESIGN-SYSTEM.md)

**Maintaining FolioWeave**

- [Architecture](docs/ARCHITECTURE.md)
- [Repository model and branch boundaries](docs/REPOSITORY-MODEL.md)
- [Visual QA](docs/VISUAL-QA.md)
- [Asset policy](docs/ASSETS.md)
- [Roadmap](docs/ROADMAP.md)
- [Changelog and releases](CHANGELOG.md)

## Example profile and media

The starter profile (`governance/demo-site.json`) describes a placeholder author with fictional projects, so the site is complete after cloning. Its artwork (project screens, icons, landscapes) is drawn from shapes by `scripts/demo-art.mjs`; it contains no real product, brand, photograph or likeness, and `npm run qa:boundary` keeps it that way. Run `npm run folio -- setup` to replace it with your own profile.

The MIT license covers software and documentation. Template-owned fonts and samples under `public/templates/` carry their own credits. Review [docs/ASSETS.md](docs/ASSETS.md) before publishing or redistributing bundled media.

## License

Software source and documentation are licensed under the [MIT License](LICENSE).

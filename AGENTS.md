<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## FolioWeave profile safety

- `site.json` is author-owned on `personal`. Never copy `governance/demo-site.json` over it, even temporarily.
- Never use `git checkout`, `git restore`, file copy, or scripted replacement on author-owned profile/assets merely to run Demo or QA checks.
- Use the existing sandboxed profile QA (`npm run qa:profiles`, `npm run qa:visual-fixtures`) for alternate-profile verification.
- Reusable app/schema/scripts/QA/docs changes must flow through `develop` -> `main` before `personal` is updated. `npm run qa:boundary` verifies that the personal tree differs from `main` only in profile-owned paths.
- `public/portfolio/` is generated, ignored publication output, not an authoring/source boundary.
- `npm run content:build` enforces the branch/profile publication boundary. Do not bypass that guard to make a check pass.
- `personal` is the protected production branch. Change it through a pull request and merge only when `validate` and `visual-regression` pass; never push around a failing check.
- When `content/resume/resume.json` exists it is the only source of the resume (see `content/resume/README.md`). After editing it run `npm run resume:build` and commit the source, lock, PDF and preview together; never hand-edit the generated PDF or preview.
- Everything on GitHub is in English, whatever language the conversation is in: branch names, commit messages, pull request titles and bodies, reviews, comments, release notes.

## Agent workflows

Step-by-step procedures live in `.claude/skills/<name>/SKILL.md`:

- `site-content`: change what the profile shows, rebuild, check and recapture the baselines that changed.
- `resume`: change the resume, rebuild it and archive its dated copies.
- `ship-shared-change`: take a reusable change through `develop` and `main` to `personal`.

## Motion

- Scroll reveals use `useViewReveal` and on-screen openings use CSS keyframes with `useOpening` (`docs/ARCHITECTURE.md`).
- Visual baselines are captured with reduced motion. Check a motion change in a browser with motion enabled, over time (sample opacity and transform while scrolling and hovering, or record), plus reduced motion and JavaScript disabled.

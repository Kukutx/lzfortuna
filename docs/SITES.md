# Delivering sites

FolioWeave is one framework for many sites. The framework lives in this
repository and is released as tags on `main` (`vX.Y.Z`). Every site built with
it, the author's own included, lives in a repository of its own that follows
those releases. A client's site is a private repository: its content never
has to be public, and it receives framework updates without copying files.

## The model

| Repository             | Branches                        | Holds                                                                            |
| ---------------------- | ------------------------------- | -------------------------------------------------------------------------------- |
| framework (this one)   | `develop` → `main` (tagged)     | templates, plugins, the content pipeline, QA, docs and the example profile       |
| one per site (private) | `main` (a release) → `personal` | `site.json`, `content/`, the site's visual baselines and its deployment settings |

A site repository keeps the same two-branch layout the framework uses for the
author's site, so every check works unchanged there:

- `main` is the framework at a release tag. It is never edited in the site;
  an upgrade moves it to a newer tag.
- `personal` is the site: profile, media, posts, resume, baselines. It is the
  production branch: the deploy workflow publishes it and branch protection
  requires `validate` and `visual-regression`.
- `upstream` points at the framework and is fetch-only.
- `npm run qa:boundary` checks that `personal` differs from `main` only in
  profile-owned paths, so framework code is never changed inside a site.
  A change the site needs goes to the framework (`develop`), ships in a
  release, and arrives through an upgrade.

## Start a site

In a checkout of the framework with its tags (`git fetch --tags`):

```bash
npm run folio -- site create ../client-site            # the latest release
npm run folio -- site create ../client-site --tag v1.5.3
```

It clones the framework into the new folder, puts `main` at the release, starts
`personal` from it and keeps no other branch. It refuses a release older than
the site commands, since a site made from it could not run `site upgrade`.
Then, in the new folder:

```bash
npm ci
npm run folio -- setup          # identity, links, template and plugins
npm run build
```

`setup` asks its questions on the terminal, or reads the answers one per line
from a file (`npm run folio -- setup < answers.txt`; an empty line keeps the
shown value). A store template whose content the new profile does not have yet
(Tavola's menu, Bottega's shop) starts from the template's sample content,
which the owner then replaces in `site.json`.

Commit the result on `personal`, create the site's repository (private for a
client) and push both branches:

```bash
git remote add origin git@github.com:OWNER/client-site.git
git push -u origin main personal
```

On GitHub, make `personal` the default branch, protect it with the `validate`
and `visual-regression` checks, and set up the host as in
[DEPLOYMENT.md](DEPLOYMENT.md). Capture the site's visual baselines on Windows
(`npm run qa:visual-baseline`) and commit them on `personal`.

## Upgrade a site

When the framework publishes a release:

```bash
npm run folio -- site upgrade --dry-run     # what would change
npm run folio -- site upgrade               # or --tag vX.Y.Z
npm ci
npm run folio -- upgrade                    # profile migrations; rebuilds generated files
npm run check
npm run qa:visual-compare                   # on Windows
```

`site upgrade` fetches the release tags, fast-forwards `main` to the release
and merges it into `personal`. It stops if `main` has commits of its own (move
them to `personal`, or to the framework) or if the working tree is not clean.
A release that changes the example profile conflicts with the site's own
`site.json` and generated files: `site upgrade` keeps the site's version of
every profile-owned path (the ones `npm run qa:boundary` allows to differ) and
finishes the merge, and `npm run folio -- upgrade` then rebuilds the generated
files for the new release; commit what it changes. A conflict in framework
code means the site changed it, which the boundary check refuses: take the
framework's version, commit, and continue with the commands above.
[UPGRADING.md](UPGRADING.md) lists what each release asks of a profile.

Open the upgrade as a pull request into `personal` when the branch is
protected, and merge it when the checks pass.

## Moving an existing site into its own repository

The author's site still lives on `personal` in the framework repository. It
moves without losing history: create the new private repository, push the
framework's `personal` there, and push the release it is based on as `main`.

```bash
git push git@github.com:OWNER/author-site.git personal vX.Y.Z:refs/heads/main
```

In a clone of the new repository, add the framework as `upstream`
(`git remote add upstream https://github.com/OWNER/folioweave.git` and
`git remote set-url --push upstream no-push`), then upgrade it like any other
site. Point the host and the deploy workflow at the new repository before
retiring `personal` in the framework.

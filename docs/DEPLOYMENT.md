# Deployment

FolioWeave follows standard Next.js deployment conventions. A deployment is a publication step, not an authoring step.

## Before deploying

Set the canonical URL in `site.json`:

```json
{
  "site": {
    "origin": "https://example.com"
  }
}
```

Run:

```bash
npm run build
```

The build publishes and validates your content, then compiles the site; a
personal site needs nothing more. If you also changed shared code, run
`npm run check` and `npm run audit:prod` and the suites in
[COMMANDS.md](COMMANDS.md). Do not deploy from a working tree whose visual
regression is unexplained.

## Choosing a host

A profile can list several hosts side by side in a `deployment` block and pick
one as the default; switching is one word, and each host keeps its own
settings and address:

```json
{
  "deployment": {
    "provider": "vercel",
    "providers": {
      "vercel": { "project": "example", "origin": "https://example.vercel.app" },
      "cloudflare": {
        "accountId": "0123456789abcdef0123456789abcdef",
        "worker": "example",
        "origin": "https://example.someone.workers.dev"
      },
      "firebase": { "projectId": "example-site", "origin": "https://example-site.web.app" }
    }
  }
}
```

```bash
npm run deploy                         # build for the default provider
npm run deploy -- cloudflare           # build for another listed provider
npm run deploy -- cloudflare --apply   # build, then publish
```

Without `--apply` nothing leaves the machine. A build for a host uses that
host's `origin` (else `site.origin`) for canonical links, the sitemap, social
cards and JSON-LD, so every copy of the site points at itself. Credentials
never live in the repository: each provider's CLI keeps its own sign-in
(`wrangler login`, `vercel login`, `firebase login`), and CI passes
`CLOUDFLARE_API_TOKEN`, `VERCEL_TOKEN` or a Firebase service account key
(`GOOGLE_APPLICATION_CREDENTIALS`) instead.

| Host | How the site runs | Free plan notes |
| --- | --- | --- |
| Vercel | Native Next.js; pushes deploy through the Git integration | About 100 deployments a day |
| Cloudflare | A Worker through the OpenNext adapter (`@opennextjs/cloudflare`); pages are prerendered and served from the Worker's assets, `/api/weather` runs in the Worker, images are optimised by the `IMAGES` binding | 100,000 requests a day, 10 ms CPU per request; 5,000 image transformations a month |
| Firebase | Static export (`out/`) on Hosting, with the same security headers; images are served as published, and the browser fetches the weather itself | Hosting on the Spark plan; server rendering would need the paid Blaze plan |

`scripts/deploy.mjs` writes each host's configuration from the profile at
deploy time (`wrangler.generated.json`, `firebase.generated.json`), so nothing
host-specific is committed besides `open-next.config.ts` and
`cloudflare-worker.mjs`. Every response carries the same security headers
(`src/config/security-headers.mjs`) on every host: Next sends them for pages,
Firebase for every file, and on Cloudflare the deploy writes them into
`.open-next/assets/_headers`, because Workers serve public files and Next's
build output without running the Worker. Next's content-hashed build output
(`/_next/static/`) is cached for a year on every host: the Firebase
configuration says so, and on Cloudflare the same `_headers` file does
(Workers otherwise serve assets with `max-age=0`). On Firebase the policy lets
the browser reach the weather service only when the profile shows the
weather. The Worker entry, `cloudflare-worker.mjs`, wraps the adapter's
Worker so optimised images (`/_next/image`) are cached as Next caches them,
four hours and then revalidated; the adapter sends no `Cache-Control` for
them. Build the Cloudflare
adapter on Linux or macOS (CI or a Linux machine): it does not support
Windows. Adding a host is one entry in the schema's `deployment.providers`,
one step in `scripts/deploy.mjs` and a row here.

Build the Firebase export on Linux (the GitHub Deploy workflow does): on
Windows, Next writes the pages' prefetch data into folders instead of flat
files and browsers get 404 for them, so the deploy script refuses such an
export.

A route handler that answers live is named `route.server.ts` (such as the
weather): hosts that run the app serve it, and the static export
leaves it out. Every other handler and metadata route (manifest, robots,
sitemap) is marked `force-static`, which `qa/deploy.test.mjs` checks.

### Deploying from GitHub Actions

Vercel builds from Git by itself. For Cloudflare or Firebase,
`.github/workflows/deploy.yml` publishes `personal` after CI has passed on
the push a merge made to it, so only a validated revision goes live; Windows
users get the Linux build the Cloudflare adapter needs. It also runs by hand
(Actions → Deploy → Run workflow, on `personal`). Turn it on in the
repository's settings, under Secrets and variables → Actions:

- Variable `DEPLOY_PROVIDER`: `cloudflare` or `firebase`, one of the hosts
  under `deployment.providers`.
- Secret `CLOUDFLARE_API_TOKEN`: a Cloudflare API token from the account in
  `accountId`, made from the "Edit Cloudflare Workers" template. Or, for
  Firebase, `FIREBASE_SERVICE_ACCOUNT`: the JSON key of a service account
  with the Firebase Hosting Admin and API Keys Viewer roles (Google Cloud
  console → IAM → Service accounts → Keys). A `FIREBASE_TOKEN` from `firebase login:ci` still works,
  but Firebase has deprecated those tokens and plans to remove them.

Firebase can also be published without a stored key, through Google's
[Workload Identity Federation](https://docs.cloud.google.com/iam/docs/workload-identity-federation-with-deployment-pipelines).
Set the variables `GCP_WORKLOAD_IDENTITY_PROVIDER`
(`projects/NUMBER/locations/global/workloadIdentityPools/POOL/providers/PROVIDER`)
and `GCP_SERVICE_ACCOUNT` (the account's address, with the same two roles);
the key secret and `FIREBASE_TOKEN` are then not used. Give the provider an
attribute condition that admits only your repository and the `production`
environment, and limit that environment's deployment branches to `personal` and
the repository's default branch (the automatic deploy runs on the latter).

A published site names the commit it was built from at `/version.txt`.

Without the variable, or with `vercel`, the workflow does nothing, so forks,
clones and sites that only Vercel serves never try to publish; any other value
stops it with an error. A site that moves to Vercel alone deletes the variable
and the host's token, and removes the old host from `deployment.providers`. Secrets stay encrypted in a public repository too. The job runs in the
`production` environment, which GitHub creates on its first run: under
Settings → Environments → production, keep the token there instead of among
the repository's secrets and limit its deployment branches to `personal` and
the repository's default branch, so no other branch's workflow can read it.
Both are needed: GitHub runs the deploy that a finished CI run starts on the
default branch (`workflow_run` events carry its ref), and the manual one on
`personal`. `DEPLOY_PROVIDER` stays a repository variable, because the job's
condition is read before the environment applies. The deploy downloads the
hosts' CLIs at a pinned major version (`HOST_CLIS` in
`scripts/npm-command.mjs`).

### Moved addresses

When a site replaces an older one, `deployment.redirects` keeps the old links
and search results working on every host. Each entry moves one path
permanently; `subpaths` also moves everything under it:

```json
"redirects": [
  { "from": "/services/sewing", "to": "/sartoria", "subpaths": true },
  { "from": "/services/3d", "to": "/#services" }
]
```

Hosts that run the app get them through `next.config.ts` (308); Firebase gets
them in `firebase.generated.json` (301). A destination that is itself
redirected is refused.

### HTTPS only (HSTS)

Every host sends `Strict-Transport-Security: max-age=63072000`: browsers that
have visited the site reach it over HTTPS only for two years. It covers the
site's own host, not its subdomains, so a business whose other subdomains
(a shop, a booking page, a router's admin page) still use plain HTTP keeps
them working. A site that serves every subdomain over HTTPS can widen the
rule in `deployment.hsts`:

```json
"hsts": { "includeSubDomains": true, "preload": true }
```

- `includeSubDomains`: the rule covers every subdomain too. Browsers keep it
  for `maxAge` seconds, so a subdomain added later without HTTPS stays
  unreachable for them until then.
- `preload`: also marks the domain for the browsers' built-in list. It needs
  `includeSubDomains` and a `maxAge` of at least a year, and the domain still
  has to be submitted at [hstspreload.org](https://hstspreload.org). Leaving
  the list takes months, so turn it on only for a domain that will stay on
  HTTPS everywhere.
- `maxAge`: seconds browsers remember the rule. A short value (300) is a safe
  way to try it; `0` tells browsers to forget it.

The setting reaches every host from the same place
(`src/site/headers.generated.json`, written by `npm run content:build`).

## Vercel

Create a project from the repository and use the standard Next.js preset. No FolioWeave-specific build adapter is required.

Recommended settings:

- Production branch: `personal` for the maintained personal site in this repository; use `main` only when deploying the reusable starter/demo profile. Protect the production branch with the `validate` and `visual-regression` required checks: Vercel deploys every deployable push to it, so the checks must gate the merge rather than report afterwards.
- Build command: the normal Next.js build (`npm run build`).
- Install command: `npm ci`.
- Node.js: the version declared in `package.json`.
- Canonical domain: match `site.origin`.

The tracked `vercel.json` uses Vercel's native `ignoreCommand` capability and the
same fail-closed path classifier as GitHub CI. Documentation-only commits skip
the application build; any author content, runtime, configuration, dependency,
governance, workflow, unknown path, or unavailable parent commit proceeds with a
normal build. This reduces redundant preview/production build work without
changing which branch owns production.

Branches that automation opens (`claude/**`, `dependabot/**`) create no Vercel
deployment at all (`git.deploymentEnabled`); CI validates them. Every push
otherwise creates a deployment in each Vercel project connected to the
repository, an ignored build included, and the Hobby plan allows 100
deployments a day for the whole account. Without this, a busy day of automated
pull requests could leave a merge into `personal` unable to deploy until the
next day. Branches people push still get previews.

When the ignore policy changes, verify it with both a documentation-only commit
and a deployable change: the former should be reported by Vercel as ignored or
skipped, while the latter must still build normally.

After attaching a custom domain, update `site.origin`, rebuild, and redeploy so canonical URLs, sitemap, Open Graph metadata, and JSON-LD point at the real production origin.

## The public demos

Each template has a public demo in its own Vercel project: `folioweave-classic`,
`folioweave-refract-light` and `folioweave-refract-dark`. None has a branch of
its own. A demo is the shared code with a demo profile
(`governance/demo-site.json` for Classic, `governance/templates/` for
Refract), staged as an isolated snapshot. It can be uploaded by hand with the
Vercel CLI:

```bash
npm run demo:deploy -- classic
npm run demo:deploy -- light
npm run demo:deploy -- dark
```

Add `--preview` to upload without promoting to production. The command never
reads or writes `site.json` or author media, works from any branch, and
removes its snapshot when it finishes.

The three projects are also connected to this repository, so they redeploy
themselves: a push to `main` updates all three with no command and no token. Each
project carries two environment variables, `FOLIO_DEMO` (`classic`, `light` or
`dark`) and `BOUNDARY_TARGET=snapshot`. `vercel.json` runs
`scripts/demo-stage.mjs` before the build; in a project that names a demo it
writes that demo's profile, artwork and sample writing into the host's checkout,
and in every other project it does nothing. It refuses to run outside a Vercel
build, because it replaces `site.json`. Demo projects build `main` and
`develop` only; other branches and pull requests are skipped.

## Other Next.js hosts

Any host with a current Next.js integration works the way Vercel does. A host
that serves only files can take the static export the Firebase step builds
(`FOLIO_HOSTING=firebase npm run build` writes `out/`).

## Post-deploy checks

Verify:

- `/` loads without console errors;
- navigation anchors and mobile menu work;
- photography opens/closes and restores focus;
- the resume prints, opens in its preview and downloads when enabled;
- `robots.txt`, `sitemap.xml`, and `manifest.webmanifest` return 200;
- disabled demo routes return 404 on a personal profile;
- the production URL and social preview metadata use the intended domain.

See [REPOSITORY-MODEL.md](REPOSITORY-MODEL.md) for the public branch and profile ownership model.

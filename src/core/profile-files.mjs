// Where a site's profile and what is generated from it live. Every script,
// check and test names these files through this module, so a path is
// defined once; the branch policy adds only what depends on the branch.

/** The site's profile: everything it publishes. */
export const PROFILE_FILE = "site.json";

/** The example profile that the framework's own branches publish. */
export const DEMO_PROFILE = "governance/demo-site.json";

/** What the content build writes from the profile. These follow the site,
 * so a site repository's `personal` may differ from `main` in them. */
export const PROFILE_OUTPUTS = Object.freeze({
  config: "src/site/config.generated.ts",
  redirects: "src/site/redirects.generated.json",
  headers: "src/site/headers.generated.json",
  media: "src/site/media.generated.ts",
  languages: "src/site/languages.generated.json",
  languageMenu: "src/site/language-menu.generated.tsx",
  translations: "src/site/translations.generated.ts",
  posts: "src/blog/posts.generated.ts",
  customPosts: "src/blog/custom-posts.generated.ts",
});

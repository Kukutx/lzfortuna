// Every page lives under src/app/[language]. The default language keeps the
// addresses without a prefix: hosts that run the app rewrite them to the
// default language's segment, and its prefixed addresses redirect to them.
// A static export moves the default language's folder to the root instead
// (scripts/deploy.mjs).

/** @typedef {{ languages: { path: string }[] }} LanguageManifest */

const escape = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Next.js `rewrites()`: unprefixed addresses are the default language's.
 * They run after files and static routes (`afterFiles`), so public files, the
 * sitemap and API routes are served as they are.
 * @param {LanguageManifest} manifest
 */
export function languageRewrites({ languages }) {
  const [defaultLanguage, ...others] = languages;
  const prefix = `/${defaultLanguage.path}`;
  const otherPrefixes = others.map((language) => escape(language.path));
  const unprefixed = otherPrefixes.length
    ? `(?!(?:${otherPrefixes.join("|")})(?:/|$)).*`
    : ".*";
  return {
    beforeFiles: [],
    afterFiles: [
      { source: "/", destination: prefix },
      { source: `/:path(${unprefixed})`, destination: `${prefix}/:path` },
    ],
    fallback: [],
  };
}

/**
 * Next.js `redirects()`: the default language's prefixed addresses move to
 * the unprefixed ones, so each page has one address.
 * @param {LanguageManifest} manifest
 */
export function languageRedirects({ languages }) {
  const prefix = `/${languages[0].path}`;
  return [
    { source: prefix, destination: "/", permanent: true },
    { source: `${prefix}/:path*`, destination: "/:path*", permanent: true },
  ];
}

/**
 * The same redirects for Firebase Hosting (301).
 * @param {LanguageManifest} manifest
 */
export function firebaseLanguageRedirects({ languages }) {
  const prefix = `/${languages[0].path}`;
  return [
    { source: prefix, destination: "/", type: 301 },
    { source: `${prefix}/:path*`, destination: "/:path*", type: 301 },
  ];
}

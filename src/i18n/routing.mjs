/**
 * Addresses across languages, from a language manifest
 * (src/site/languages.generated.json): the default language keeps
 * unprefixed addresses, every other one is served under its path prefix and
 * has only the routes the manifest lists for it. Pure; client-safe.
 *
 * @typedef {{ locale: string, path: string, label: string, dir: "ltr" | "rtl" }} SiteLanguage
 * @typedef {{ defaultLocale: string, languages: SiteLanguage[], routes: Record<string, string[]> }} LanguageManifest
 */

const ASSET = /\.[a-z0-9]{2,5}$/i;

/** @param {LanguageManifest} manifest */
export function createLanguageRouting(manifest) {
  const languages = manifest.languages;
  const defaultLanguage = languages[0];
  /** @param {Pick<SiteLanguage, "locale">} language */
  const isDefaultLanguage = (language) =>
    language.locale === defaultLanguage.locale;
  /** @param {string | undefined} path */
  const languageByPath = (path) =>
    languages.find((language) => language.path === path);
  /** @param {SiteLanguage} language @param {string} pathname */
  const hasRoute = (language, pathname) =>
    isDefaultLanguage(language) ||
    (manifest.routes[language.locale] ?? []).includes(pathname);
  /** @param {SiteLanguage} language @param {string} pathname @param {string} rest */
  const prefixed = (language, pathname, rest = "") =>
    isDefaultLanguage(language)
      ? `${pathname}${rest}`
      : `/${language.path}${pathname === "/" ? "" : pathname}${rest}`;

  /**
   * The address of an internal link in a language. Links to pages the
   * language does not have (the blog, hand-authored pages), files, API routes,
   * hashes and external addresses come back unchanged, so they keep working.
   * @param {string} href @param {SiteLanguage} language
   */
  function localizeHref(href, language) {
    if (
      isDefaultLanguage(language) ||
      !href.startsWith("/") ||
      href.startsWith("//")
    )
      return href;
    const [, pathname = "", rest = ""] = /^([^?#]*)(.*)$/.exec(href) ?? [];
    const route = pathname || "/";
    if (ASSET.test(route) || route.startsWith("/api/")) return href;
    return hasRoute(language, route) ? prefixed(language, route, rest) : href;
  }

  /**
   * Splits an address into its language and the address without prefix. The
   * default language's own prefix is stripped too: a prerendered page sees
   * its route (`/en/products`) where the browser shows `/products`.
   * @param {string} pathname
   */
  function splitPathname(pathname) {
    const [, first = "", ...rest] = pathname.split("/");
    const language = languageByPath(first);
    if (language)
      return {
        language,
        pathname: `/${rest.join("/")}`.replace(/\/$/, "") || "/",
      };
    return { language: defaultLanguage, pathname: pathname || "/" };
  }

  /**
   * The same page in every language that has it, for `hreflang` links and
   * the language menu. With `fallbackToHome`, a language without the page
   * links to its home page (`exact: false`) instead of being left out.
   * @param {string} pathname
   */
  function languageAlternates(pathname, { fallbackToHome = false } = {}) {
    return languages.flatMap((language) =>
      hasRoute(language, pathname)
        ? [{ language, href: prefixed(language, pathname), exact: true }]
        : fallbackToHome
          ? [{ language, href: prefixed(language, "/"), exact: false }]
          : [],
    );
  }

  return {
    languages,
    defaultLanguage,
    isMultilingual: languages.length > 1,
    isDefaultLanguage,
    languageByPath,
    hasRoute,
    localizeHref,
    splitPathname,
    languageAlternates,
  };
}

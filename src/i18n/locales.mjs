/**
 * The languages a site publishes. The default language is the profile's
 * `site.identity.locale` and keeps unprefixed addresses; each entry of
 * `site.languages` adds one more, published under its own path prefix
 * (`/it/...`, `/zh/...`). Pure functions shared by publication, the CLI and
 * the runtime, so every part of the site agrees on the same list.
 */

/** A path prefix: a lowercase language tag such as `it`, `zh` or `en-gb`. */
export const LANGUAGE_PATH_PATTERN = /^[a-z]{2,3}(?:-[a-z0-9]{2,8})*$/;

/** First path segments the framework owns. Publication also refuses a path
 * that a registered page, a template page or a folder of public/ uses. */
export const RESERVED_SEGMENTS = Object.freeze([
  "_next",
  "api",
  "blogs",
  "portfolio",
  "tools",
]);

/** The canonical form of a BCP 47 tag; throws on a tag that is not one. */
export function canonicalLocale(tag) {
  if (typeof tag !== "string" || !tag.trim())
    throw new RangeError(`Not a language tag: ${JSON.stringify(tag)}`);
  const [canonical] = Intl.getCanonicalLocales(tag);
  return canonical;
}

/** `ltr` or `rtl`, from the language's script. */
export function textDirection(locale) {
  const value = new Intl.Locale(locale);
  const info =
    typeof value.getTextInfo === "function"
      ? value.getTextInfo()
      : value.textInfo;
  return info?.direction === "rtl" ? "rtl" : "ltr";
}

/** The language subtag (`zh` for `zh-Hant-TW`). */
export function languageOf(locale) {
  return new Intl.Locale(locale).language;
}

/** Default path prefix of a language: its language subtag. */
export function defaultLanguagePath(locale) {
  return languageOf(locale).toLowerCase();
}

/**
 * The name of a language in that language, as a menu shows it: "Italiano",
 * "English", "中文". When two published languages share a language subtag,
 * the region or script tells them apart ("British English", "繁體中文").
 */
export function languageLabel(locale, { shared = false } = {}) {
  const names = new Intl.DisplayNames([locale], {
    type: "language",
    fallback: "code",
  });
  const tag = new Intl.Locale(locale);
  const name =
    (shared
      ? names.of(tag.script ? `${tag.language}-${tag.script}` : locale)
      : names.of(tag.language)) ?? locale;
  return name.charAt(0).toLocaleUpperCase(locale) + name.slice(1);
}

/**
 * Resolves the profile's languages. Returns the default language first, then
 * the published additional languages in profile order; `drafts` holds the ones
 * marked `draft`, which are validated but not published. Throws on an invalid
 * tag, a duplicate language or a duplicate path.
 */
export function siteLanguages(profile) {
  const defaultLocale = canonicalLocale(profile.site.identity.locale);
  const entries = [
    { locale: defaultLocale, path: undefined, label: undefined, draft: false },
    ...(profile.site.languages ?? []).map((entry) => ({
      ...entry,
      locale: canonicalLocale(entry.locale),
      draft: entry.draft === true,
    })),
  ];
  const seen = new Map();
  for (const entry of entries) {
    if (seen.has(entry.locale))
      throw new Error(
        `site.languages lists ${entry.locale} ${entry.locale === defaultLocale ? "although it is the default language (site.identity.locale)" : "twice"}.`,
      );
    seen.set(entry.locale, entry);
  }
  const languageCount = new Map();
  for (const { locale } of entries)
    languageCount.set(
      languageOf(locale),
      (languageCount.get(languageOf(locale)) ?? 0) + 1,
    );
  const paths = new Map();
  const resolved = entries.map((entry, index) => {
    const path = entry.path ?? defaultLanguagePath(entry.locale);
    if (!LANGUAGE_PATH_PATTERN.test(path))
      throw new Error(
        `site.languages: path "${path}" for ${entry.locale} must be a lowercase language code such as "it" or "en-gb".`,
      );
    if (paths.has(path))
      throw new Error(
        `${entry.locale} and ${paths.get(path)} would both be published under /${path}. Give ${index === 0 ? paths.get(path) : entry.locale} its own "path" in site.languages, such as "${entry.locale.toLowerCase()}".`,
      );
    if (RESERVED_SEGMENTS.includes(path))
      throw new Error(
        `site.languages: /${path} is a framework address and cannot be the path of ${entry.locale}.`,
      );
    paths.set(path, entry.locale);
    const shared = languageCount.get(languageOf(entry.locale)) > 1;
    return {
      locale: entry.locale,
      path,
      label: entry.label ?? languageLabel(entry.locale, { shared }),
      dir: textDirection(entry.locale),
      default: index === 0,
      draft: entry.draft,
    };
  });
  return {
    defaultLocale,
    languages: resolved.filter((entry) => !entry.draft),
    drafts: resolved.filter((entry) => entry.draft),
  };
}

/**
 * The best language for a list of preferences (such as `navigator.languages`
 * or an Accept-Language header): an exact tag, then the same language, then
 * null. Preferences are tried in order.
 */
export function matchLanguage(preferences, languages) {
  for (const preference of preferences) {
    let wanted;
    try {
      wanted = canonicalLocale(preference);
    } catch {
      continue;
    }
    const exact = languages.find((entry) => entry.locale === wanted);
    if (exact) return exact;
    const sameLanguage = languages.find(
      (entry) => languageOf(entry.locale) === languageOf(wanted),
    );
    if (sameLanguage) return sameLanguage;
  }
  return null;
}

/** The interface languages the business plugins ship copy for. */
export type SiteLanguage = "en" | "it" | "zh";

/** The plugin copy for a BCP 47 site locale: Italian for it-*, Chinese for
 * zh-*, English otherwise. Options can still replace every string. */
export function siteLanguage(locale: string): SiteLanguage {
  const language = locale.toLowerCase().split(/[-_]/)[0];
  return language === "it" || language === "zh" ? language : "en";
}

/** A list in the site's language, such as "maps and videos". */
export function listOf(items: readonly string[], locale: string) {
  try {
    return new Intl.ListFormat(locale, {
      style: "long",
      type: "conjunction",
    }).format(items);
  } catch {
    return items.join(", ");
  }
}

/**
 * Message helpers safe for client code: they carry no dictionary, so a client
 * component that formats a message it received ships no other language.
 */

/** Fills `{name}` placeholders. */
export function format(
  template: string,
  values: Readonly<Record<string, string | number>>,
) {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.hasOwn(values, key) ? String(values[key]) : match,
  );
}

/** A locale's language and script, or null for a malformed tag. */
function languageAndScript(locale: string) {
  try {
    const { language, script } = new Intl.Locale(locale).maximize();
    return { language, script };
  } catch {
    return null;
  }
}

/**
 * The dictionary for a locale from a set keyed by language code: the exact
 * tag first (`it-CH`), then the language and script (`zh-Hant`), then the
 * language (`it`, `zh`) when it is written in the same script, then `en`.
 * So `zh` (Simplified) serves `zh-CN` and `zh-SG`, while `zh-TW` and `zh-HK`
 * get English until a `zh-Hant` dictionary exists.
 */
export function pickMessages<T>(
  dictionaries: Readonly<Record<string, T>> & { en: T },
  locale: string,
): T {
  if (Object.hasOwn(dictionaries, locale)) return dictionaries[locale];
  const tag = languageAndScript(locale);
  if (!tag) return dictionaries.en;
  const scripted = `${tag.language}-${tag.script}`;
  if (Object.hasOwn(dictionaries, scripted)) return dictionaries[scripted];
  if (
    Object.hasOwn(dictionaries, tag.language) &&
    languageAndScript(tag.language)?.script === tag.script
  )
    return dictionaries[tag.language];
  return dictionaries.en;
}

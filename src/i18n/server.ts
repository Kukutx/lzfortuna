import "server-only";
import { notFound } from "next/navigation";
import { language as languageSegment } from "next/root-params";
import defaultProfile from "@/site/config.generated";
import translations from "@/site/translations.generated";
import type { SiteProfile } from "@/site/schema";
import {
  isDefaultLanguage,
  languageByPath,
  localizeHref,
  type SiteLanguage,
} from "./site";

/**
 * The language of the page being rendered, from the first segment of its
 * address. Every page lives under `src/app/[language]`; the default
 * language's pages are served without the prefix (see next.config.ts).
 */
export async function currentLanguage(): Promise<SiteLanguage> {
  const language = languageByPath(await languageSegment());
  if (!language) notFound();
  return language;
}

/** Internal links point at the language's own pages where it has them. */
function localizeLinks<T>(value: T, language: SiteLanguage): T {
  if (Array.isArray(value))
    return value.map((item) => localizeLinks(item, language)) as T;
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [
        key,
        key === "href" && typeof item === "string"
          ? localizeHref(item, language)
          : localizeLinks(item, language),
      ]),
    ) as T;
  return value;
}

const profiles = new Map<string, SiteProfile>();

/** The published profile in a language: its translation merged in, its links localized. */
export function profileFor(language: SiteLanguage): SiteProfile {
  if (isDefaultLanguage(language)) return defaultProfile;
  let profile = profiles.get(language.locale);
  if (!profile) {
    profile = localizeLinks(
      translations[language.locale] ?? defaultProfile,
      language,
    );
    profiles.set(language.locale, profile);
  }
  return profile;
}

/**
 * A plugin's options in a language: its translated settings (a label, a
 * title) where the translation has them, the published options otherwise.
 */
export function pluginOptions<T>(id: string, locale: string, options: T): T {
  const translated = translations[locale]?.plugins?.[id]?.options;
  return (translated as T | undefined) ?? options;
}

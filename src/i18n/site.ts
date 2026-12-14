/**
 * The site's published languages and the addresses each one has, bound to
 * the generated language manifest. Safe for client code.
 */
import manifest from "@/site/languages.generated.json";
import { createLanguageRouting } from "./routing.mjs";

export type SiteLanguage = {
  locale: string;
  /** The address prefix (`it` in `/it/...`); unused by the default language. */
  path: string;
  /** The language's name as the language menu shows it. */
  label: string;
  dir: "ltr" | "rtl";
};

const routing = createLanguageRouting(
  manifest as Parameters<typeof createLanguageRouting>[0],
);

export const siteLanguages: readonly SiteLanguage[] = routing.languages;
export const defaultLanguage: SiteLanguage = routing.defaultLanguage;
export const {
  isMultilingual,
  isDefaultLanguage,
  languageByPath,
  hasRoute,
  localizeHref,
  splitPathname,
  languageAlternates,
} = routing;

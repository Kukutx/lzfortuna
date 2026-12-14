import "server-only";
import { siteConfig } from "@/site";
import { pluginCapabilities } from "@/site/plugin-capabilities.generated";
import { profileFor } from "@/i18n/server";
import type { SiteLanguage } from "@/i18n/site";
import type { PluginContext, PluginLocation, PluginSite } from "./contracts";

const sites = new Map<string, PluginSite>();

/** The site facts every plugin may read, built once per language from the
 * profile. The store block is the one source of a business's contacts,
 * places and hours; a personal site has its email address and no locations.
 * Names and hours as visitors read them come from the language's
 * translation; addresses, numbers and the time zone are the same in all. */
export function pluginSite(language: SiteLanguage): PluginSite {
  const cached = sites.get(language.locale);
  if (cached) return cached;
  const profile = profileFor(language);
  const store = profile.store;
  const site: PluginSite = {
    name: profile.site.identity.name,
    origin: siteConfig.origin,
    locale: language.locale,
    timeZone: siteConfig.location.timeZone,
    contact: {
      email: store?.contact?.email ?? profile.site.contact?.email,
      phone: store?.contact?.phone,
      displayPhone: store?.contact?.displayPhone,
      whatsapp: store?.contact?.whatsapp,
    },
    locations: (store?.locations ?? []).map((location): PluginLocation => ({
      id: location.id,
      name: location.name,
      mapName: location.mapName,
      street: location.street || undefined,
      postalCode: location.postalCode,
      city: location.city,
      region: location.region,
      country: location.country,
      phone: location.phone,
      primary: location.primary,
      hours: location.hours,
      openingHours: location.openingHours,
    })),
  };
  sites.set(language.locale, site);
  return site;
}

/** The context the core hands a plugin slot or page in the page's language;
 * callers add what only they know, such as the article or the menu pages. */
export function pluginContext(
  language: SiteLanguage,
  extra: Omit<PluginContext, "locale" | "site" | "capabilities"> = {},
): PluginContext {
  return {
    locale: language.locale,
    site: pluginSite(language),
    capabilities: pluginCapabilities,
    ...extra,
  };
}

import type { Metadata } from "next";
import { siteConfig } from "./site";
import { blogContent } from "@/site";
import { templateCategory } from "@/site/template.generated";
import type { SiteProfile } from "@/site/schema";
import {
  defaultLanguage,
  isDefaultLanguage,
  isMultilingual,
  languageAlternates,
  localizeHref,
  type SiteLanguage,
} from "@/i18n/site";
import { coreMessages, format } from "@/i18n/messages";

const { origin } = siteConfig;
/** A store site speaks as its business, not as a person's portfolio. */
const isStore = templateCategory === "store";

/** Open Graph writes locales with an underscore: `it_IT`. */
const openGraphLocale = (locale: string) => locale.replaceAll("-", "_");

/**
 * `hreflang` links for a page: every language that has it, plus `x-default`
 * for the default language's address. Nothing on a one-language site, so its
 * head stays as it was.
 */
export function alternateLanguages(path: string) {
  if (!isMultilingual) return undefined;
  const alternates = languageAlternates(path);
  if (alternates.length < 2) return undefined;
  return Object.fromEntries([
    ...alternates.map(({ language, href }) => [language.locale, href]),
    ["x-default", path],
  ]);
}

function siteTitle(profile: SiteProfile, language: SiteLanguage) {
  const { identity, location } = profile.site;
  const roleIn = format(coreMessages(language.locale).roleIn, {
    role: identity.role,
    country: location.country,
  });
  return (
    profile.seo.title ??
    (isStore
      ? `${identity.name} | ${identity.role || profile.store?.tagline}`
      : `${identity.name} | ${roleIn}${
          identity.company ? ` | ${identity.company}` : ""
        }`)
  );
}

/** The site-wide metadata of one language, from its translated profile. */
export function createRootMetadata(
  profile: SiteProfile,
  language: SiteLanguage = defaultLanguage,
): Metadata {
  const { identity, location, assets } = profile.site;
  const title = siteTitle(profile, language);
  const messages = coreMessages(language.locale);
  const description = profile.seo.description;
  const home = localizeHref("/", language);
  const languages = alternateLanguages("/");
  const twitterHandle = siteConfig.social.twitterHandle;
  return {
    metadataBase: new URL(origin),
    title,
    description,
    keywords: [...profile.seo.keywords],
    authors: [{ name: identity.name }],
    manifest: "/manifest.webmanifest",
    alternates: { canonical: home, ...(languages ? { languages } : {}) },
    icons: {
      icon: [{ url: assets.icon }],
      apple: assets.appleTouchIcon,
    },
    openGraph: {
      type: "website",
      url: isDefaultLanguage(language) ? origin : `${origin}${home}`,
      title,
      description,
      siteName: isStore
        ? identity.name
        : format(messages.siteNamePersonal, { name: identity.name }),
      locale: openGraphLocale(language.locale),
      ...(languages
        ? {
            alternateLocale: Object.keys(languages)
              .filter(
                (locale) =>
                  locale !== "x-default" && locale !== language.locale,
              )
              .map(openGraphLocale),
          }
        : {}),
      images: [
        {
          url: assets.socialPreview,
          alt: `${identity.name} - ${format(messages.roleIn, {
            role: identity.role,
            country: location.country,
          })}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      ...(twitterHandle ? { creator: twitterHandle, site: twitterHandle } : {}),
      title,
      description,
      images: [assets.socialPreview],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
  };
}

/** The author as schema.org data, in the language of the page. */
export function createPersonJsonLd(
  profile: SiteProfile,
  language: SiteLanguage = defaultLanguage,
) {
  const { identity, socialLinks } = profile.site;
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: identity.name,
    alternateName: identity.firstName,
    jobTitle: identity.role,
    ...(identity.company
      ? { worksFor: { "@type": "Organization", name: identity.company } }
      : {}),
    url: isDefaultLanguage(language)
      ? origin
      : `${origin}${localizeHref("/", language)}`,
    sameAs: socialLinks
      .filter(
        ({ href }) => href.startsWith("http://") || href.startsWith("https://"),
      )
      .map(({ href }) => href),
    description: profile.seo.description,
    knowsAbout: [...profile.seo.knowsAbout],
    ...(profile.seo.award ? { award: profile.seo.award } : {}),
    ...(isMultilingual ? { inLanguage: language.locale } : {}),
  };
}

type RouteMetadataInput = {
  title: string;
  description: string;
  /** The page's address in the default language, such as `/products`. */
  path: string;
  /** The page's language; its address and `hreflang` links follow it. */
  language?: SiteLanguage;
  image?: string;
  icons?: Metadata["icons"];
};

export function createRouteMetadata({
  title,
  description,
  path,
  language = defaultLanguage,
  image,
  icons,
}: RouteMetadataInput): Metadata {
  const languages = alternateLanguages(path);
  return {
    title,
    description,
    alternates: {
      canonical: localizeHref(path, language),
      ...(languages ? { languages } : {}),
    },
    ...(icons ? { icons } : {}),
    ...(image
      ? {
          openGraph: { images: [image] },
          twitter: { card: "summary_large_image", images: [image] },
        }
      : {}),
  };
}

export const blogMetadata = createRouteMetadata({
  title: `${blogContent.title} | ${siteConfig.identity.name}`,
  description: blogContent.description,
  path: "/blogs",
});

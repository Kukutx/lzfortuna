import "server-only";
import { cache } from "react";
import { profile } from "@/site";
import { CONTENT_BLOCK_KEYS } from "@/site/schema.generated";
import { templateId, templateOptions } from "@/site/template.generated";
import { pluginPageLinks } from "@/site/plugin-page-links.generated";
import type { SiteProfile } from "@/site/schema";
import { currentLanguage, profileFor } from "@/i18n/server";
import {
  defaultLanguage,
  isDefaultLanguage,
  localizeHref,
  siteLanguages,
  type SiteLanguage,
} from "@/i18n/site";
import type { TemplateContext } from "./contracts";
import { getBlogIndexPosts } from "@/blog";

function contextOf(
  profile: SiteProfile,
  language: SiteLanguage,
): TemplateContext {
  // Publication fills every content block, so a block is never absent here.
  const blocks = Object.fromEntries(
    CONTENT_BLOCK_KEYS.map((key) => [key, profile[key]]),
  ) as TemplateContext["blocks"];
  return {
    site: profile.site,
    introduction: profile.hero,
    biography: profile.about,
    projects: profile.projects,
    photography: blocks.photography,
    writing: profile.blog,
    features: profile.features,
    blocks,
    store: blocks.store,
    closingQuote: blocks.footerBook,
    // Plugin pages live under the language's address too; actions are hashes.
    pluginLinks: pluginPageLinks.map((link) => ({
      ...link,
      href: localizeHref(link.href, language),
    })),
    options: isDefaultLanguage(language)
      ? templateOptions
      : (profile.template?.settings?.[templateId] ?? templateOptions),
    capabilities: { writing: getBlogIndexPosts().length > 0 },
    language: { ...language, default: isDefaultLanguage(language) },
    languages: siteLanguages,
  };
}

/** The default language's context, for code that renders outside a page. */
export const templateContext: TemplateContext = contextOf(
  profile,
  defaultLanguage,
);

const contexts = new Map<string, TemplateContext>([
  [defaultLanguage.locale, templateContext],
]);

/** The context of the page being rendered, in its language. */
export const getTemplateContext = cache(async (): Promise<TemplateContext> => {
  const language = await currentLanguage();
  let context = contexts.get(language.locale);
  if (!context) {
    context = contextOf(profileFor(language), language);
    contexts.set(language.locale, context);
  }
  return context;
});

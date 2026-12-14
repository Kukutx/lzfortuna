import type { MetadataRoute } from "next";
import { getBlogIndexPosts, getBlogTags } from "@/blog";
import { siteConfig } from "@/config/site";
import { resolvePublishedRoutes } from "@/site/publication-policy.mjs";
import { pluginPageLinks } from "@/site/plugin-page-links.generated";
import { templatePageLinks } from "@/site/template.generated";
import { isMultilingual, languageAlternates } from "@/i18n/site";

/** Built once from the profile, so static hosts can serve it as a file. */
export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogIndexPosts();
  const tags = getBlogTags();
  // A post changes on its date; a tag page changes with its newest post.
  const modified = new Map([
    ...posts.map((post) => [post.href, post.date] as const),
    ...tags.map((tag) => [tag.href, tag.posts[0].date] as const),
  ]);
  return resolvePublishedRoutes({
    blogRoutes: [...modified.keys()],
    pluginRoutes: [
      ...pluginPageLinks
        .filter((link) => link.kind === "page")
        .map((page) => page.href),
      ...templatePageLinks.map((page) => page.href),
    ],
  }).flatMap((route): MetadataRoute.Sitemap => {
    // Each language that has the page lists it, and names the others.
    const alternates = isMultilingual ? languageAlternates(route) : [];
    const languages =
      alternates.length > 1
        ? {
            alternates: {
              languages: Object.fromEntries(
                alternates.map(({ language, href }) => [
                  language.locale,
                  absolute(href),
                ]),
              ),
            },
          }
        : {};
    return (alternates.length ? alternates : [{ href: route }]).map(
      ({ href }) => ({
        url: absolute(href),
        changeFrequency: route.includes("privacy") ? "yearly" : "monthly",
        priority: route === "/" ? 1 : route.includes("privacy") ? 0.2 : 0.7,
        ...(modified.has(route) ? { lastModified: modified.get(route) } : {}),
        ...languages,
      }),
    );
  });
}

// Tag slugs may be written in any script.
const absolute = (href: string) =>
  `${siteConfig.origin}${href === "/" ? "" : encodeURI(href)}`;

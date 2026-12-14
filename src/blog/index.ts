import "server-only";
import { resolvePublishedRoutes } from "@/site/publication-policy.mjs";
import { markdownPosts } from "./posts.generated";
import { buildTagIndex } from "./taxonomy.mjs";
import { customBlogPosts } from "./custom-posts.generated";
import type { BlogPostSummary, CustomBlogPost, MarkdownBlogPost } from "./types";

export function getMarkdownBlogPosts(): MarkdownBlogPost[] {
  return markdownPosts;
}

export function getMarkdownBlogPost(slug: string): MarkdownBlogPost | undefined {
  return getMarkdownBlogPosts().find((post) => post.slug === slug);
}

/**
 * The content build already writes only published custom posts. Filtering by
 * the route registry here as well keeps an unregistered page out when the
 * generated index and the registry disagree, as in the QA profile sandbox,
 * without importing the Markdown build pipeline into every blog route.
 */
function getPublishedCustomBlogPosts(): CustomBlogPost[] {
  const routes = new Set(resolvePublishedRoutes());
  // Typed here because a profile without custom posts generates an empty list.
  const posts: CustomBlogPost[] = customBlogPosts;
  return posts.filter((post) => routes.has(post.href));
}

export function getBlogIndexPosts(): BlogPostSummary[] {
  return [...getMarkdownBlogPosts(), ...getPublishedCustomBlogPosts()].sort((a, b) =>
    b.date.localeCompare(a.date),
  );
}

/** Tags of the published posts, each with its posts, newest first. */
export function getBlogTags() {
  return buildTagIndex(getBlogIndexPosts());
}

export function getBlogTag(slug: string) {
  return getBlogTags().find((tag) => tag.slug === slug);
}

export { formatBlogDate } from "./format";
export type {
  BlogHeading,
  BlogPostSummary,
  CustomBlogPost,
  MarkdownBlogPost,
} from "./types";

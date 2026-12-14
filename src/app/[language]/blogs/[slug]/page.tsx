import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exportableParams } from "@/lib/static-params.mjs";
import { getMarkdownBlogPost, getMarkdownBlogPosts } from "@/blog";
import BlogPost from "@/site/template-blog-post.generated";
import ArticlePlugins from "@/site/plugins-article-after.generated";
import { BlogPostingJsonLd } from "@/components/blog/blog-json-ld";
import { pluginContext } from "@/core/plugin-context";
import { getTemplateContext } from "@/core/template-context";
import { requireLanguageRoute } from "@/site/route-guard";
import { createBlogMetadata } from "@/blog/metadata";

export const dynamicParams = false;

export function generateStaticParams() {
  return exportableParams(
    getMarkdownBlogPosts().map((post) => ({ slug: post.slug })),
    "slug",
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getMarkdownBlogPost(slug);
  if (!post) return {};

  return createBlogMetadata(post);
}

export default async function BlogPostRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getMarkdownBlogPost(slug);
  if (!post) notFound();
  await requireLanguageRoute(post.href);
  const templateContext = await getTemplateContext();
  const context = pluginContext(templateContext.language, {
    article: { id: post.id ?? post.slug, title: post.title, href: post.href },
  });
  return (
    <>
      <BlogPostingJsonLd post={post} />
      <BlogPost
        post={post}
        context={templateContext}
        afterArticle={<ArticlePlugins context={context} />}
      />
    </>
  );
}

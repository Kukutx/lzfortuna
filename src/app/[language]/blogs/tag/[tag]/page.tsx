import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exportableParams } from "@/lib/static-params.mjs";
import { getBlogTag, getBlogTags } from "@/blog";
import { createRouteMetadata } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { blogContent } from "@/site";
import BlogTag from "@/site/template-blog-tag.generated";
import { getTemplateContext } from "@/core/template-context";
import { requireLanguageRoute } from "@/site/route-guard";

export const dynamicParams = false;

export function generateStaticParams() {
  return exportableParams(
    getBlogTags().map((tag) => ({ tag: tag.slug })),
    "tag",
  );
}

/** A tag written in a non-Latin script may arrive percent-encoded. */
function findTag(segment: string) {
  try {
    return getBlogTag(decodeURIComponent(segment));
  } catch {
    return getBlogTag(segment);
  }
}

const postCount = (count: number) =>
  `${count} ${count === 1 ? "post" : "posts"}`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ tag: string }>;
}): Promise<Metadata> {
  const tag = findTag((await params).tag);
  if (!tag) return {};
  return createRouteMetadata({
    title: `${tag.label} | ${blogContent.title} | ${siteConfig.identity.name}`,
    description: `${postCount(tag.posts.length)} tagged ${tag.label}.`,
    path: tag.href,
  });
}

export default async function BlogTagRoute({
  params,
}: {
  params: Promise<{ tag: string }>;
}) {
  const tag = findTag((await params).tag);
  if (!tag) notFound();
  await requireLanguageRoute(tag.href);

  return (
    <BlogTag
      tag={{ ...tag, labels: getBlogTags().map((item) => item.label) }}
      context={await getTemplateContext()}
    />
  );
}

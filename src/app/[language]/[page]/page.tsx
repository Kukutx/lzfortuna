import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { exportableParams } from "@/lib/static-params.mjs";
import { createRouteMetadata } from "@/config/seo";
import { getTemplateContext } from "@/core/template-context";
import { templatePages } from "@/site/template-pages.generated";

// Only the selected template's pages exist; publication follows the template.
export const dynamicParams = false;

export function generateStaticParams() {
  return exportableParams(
    templatePages.map((page) => ({ page: page.path })),
    "page",
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page: path } = await params;
  const page = templatePages.find((item) => item.path === path);
  if (!page) return {};
  const context = await getTemplateContext();
  const { title, description } = page.describe(context);
  return createRouteMetadata({
    title: `${title} | ${context.site.identity.name}`,
    description: description ?? title,
    path: page.href,
    language: context.language,
  });
}

export default async function TemplatePageRoute({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page: path } = await params;
  const page = templatePages.find((item) => item.path === path);
  if (!page) notFound();
  const { Page } = page;
  return <Page context={await getTemplateContext()} />;
}

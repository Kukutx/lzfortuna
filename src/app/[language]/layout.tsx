import type { Metadata, Viewport } from "next";
import { createRootMetadata } from "@/config/seo";
import { getTemplateContext } from "@/core/template-context";
import { SiteDocument } from "@/core/site-document";
import { siteViewport } from "@/core/viewport";
import { profileFor } from "@/i18n/server";
import { siteLanguages } from "@/i18n/site";

// Every published language is prerendered; any other prefix is not a page.
export const dynamicParams = false;

export function generateStaticParams() {
  return siteLanguages.map((language) => ({ language: language.path }));
}

export async function generateMetadata(): Promise<Metadata> {
  const { language } = await getTemplateContext();
  return createRootMetadata(profileFor(language), language);
}

export const viewport: Viewport = siteViewport;

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SiteDocument context={await getTemplateContext()}>{children}</SiteDocument>
  );
}

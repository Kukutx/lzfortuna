import type { Metadata, Viewport } from "next";
import { createRootMetadata } from "@/config/seo";
import { templateContext } from "@/core/template-context";
import { SiteDocument } from "@/core/site-document";
import { siteViewport } from "@/core/viewport";
import { coreMessages } from "@/i18n/messages";
import { profileFor } from "@/i18n/server";
import NotFoundView from "@/site/template-not-found.generated";

// An address that matches no page has no language segment: it is answered in
// the default language, inside the same document as every page. A page that
// calls notFound() gets [language]/not-found.tsx, in its own language.
const messages = coreMessages(templateContext.language.locale);

export const metadata: Metadata = {
  ...createRootMetadata(profileFor(templateContext.language)),
  title: messages.notFoundTitle,
  description: messages.notFoundDescription,
};

export const viewport: Viewport = siteViewport;

export default function GlobalNotFound() {
  return (
    <SiteDocument context={templateContext}>
      <NotFoundView context={templateContext} />
    </SiteDocument>
  );
}

import "server-only";
import type { ReactNode } from "react";
import { createPersonJsonLd } from "@/config/seo";
import { serializeJsonLd } from "@/lib/json-ld";
import { templateCategory, templateId } from "@/site/template.generated";
import TemplateLayout from "@/site/template-layout.generated";
import TopPlugins from "@/site/plugins-site-top.generated";
import FooterPlugins from "@/site/plugins-site-footer.generated";
import FloatingPlugins from "@/site/plugins-site-floating.generated";
import LanguageMenu from "@/site/language-menu.generated";
import { pluginPageLinks } from "@/site/plugin-page-links.generated";
import { profileFor } from "@/i18n/server";
import { localizeHref } from "@/i18n/site";
import { pluginContext } from "./plugin-context";
import { coreMessages } from "@/i18n/messages";
import type { TemplateContext } from "./contracts";

/**
 * The document every page shares: `<html>` in the page's language, the
 * template's layout with the plugin slots and the language menu, and the
 * author's structured data. The root layout and the global 404 page use it.
 */
export function SiteDocument({
  context,
  children,
}: {
  context: TemplateContext;
  children: ReactNode;
}) {
  const { locale, dir } = context.language;
  return (
    <html
      lang={locale}
      {...(dir === "rtl" ? { dir } : {})}
      data-template={templateId}
    >
      <body>
        <TemplateLayout
          context={context}
          slots={{
            top: <TopPlugins context={pluginContext(context.language)} />,
            footer: <FooterPlugins context={pluginContext(context.language)} />,
            floating: (
              <FloatingPlugins
                context={pluginContext(context.language, {
                  pages: pluginPageLinks.map((link) => ({
                    ...link,
                    href: localizeHref(link.href, context.language),
                  })),
                })}
              />
            ),
            languages: (
              <LanguageMenu label={coreMessages(locale).languageMenu} />
            ),
          }}
        >
          {children}
        </TemplateLayout>
        {/* Store templates publish their own business data instead. */}
        {templateCategory !== "store" && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(
                createPersonJsonLd(
                  profileFor(context.language),
                  context.language,
                ),
              ),
            }}
          />
        )}
      </body>
    </html>
  );
}

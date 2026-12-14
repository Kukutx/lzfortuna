import type { CSSProperties } from "react";
import { PluginFont } from "@/components/system/plugin-font";
import type { TemplateModule } from "@/extension";
import { serializeJsonLd } from "@/lib/json-ld";
import { sans, sansExtended, serif, serifExtended } from "./fonts";
import { contactLinks, Footer, Header } from "./parts";
import styles from "./locanda.module.css";
import { locandaOf, external } from "./locanda";
import { structuredData } from "./structured-data";
import "./host.css";

const Layout: TemplateModule["Layout"] = ({ children, context, slots }) => {
  const locanda = locandaOf(context);
  const call = contactLinks(locanda).find(
    (link) => !link.href.startsWith("mailto:"),
  );
  const bar = [
    locanda.reserveHref && {
      href: locanda.reserveHref,
      label: locanda.copy.bookShort,
    },
    call &&
      call.href !== locanda.reserveHref && {
        href: call.href,
        label: call.short,
      },
  ].filter((item): item is { href: string; label: string } => Boolean(item));
  return (
    <>
      <div
        className={`${sans.variable} ${serif.variable} ${sansExtended.variable} ${serifExtended.variable} ${styles.shell}`}
        data-locanda-palette={locanda.palette}
        data-bar={bar.length ? "" : undefined}
      >
        <PluginFont
          template="locanda"
          family={sans.style.fontFamily}
          heading={serif.style.fontFamily}
        />
        <a href="#content" className={styles.skip}>
          {locanda.copy.skipToContent}
        </a>
        {locanda.locations.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(structuredData(context)),
            }}
          />
        )}
        {slots.top}
        <Header locanda={locanda} />
        {children}
        {slots.languages}
        {slots.footer}
        <Footer locanda={locanda} />
        {bar.length > 0 && (
          <nav
            aria-label={locanda.copy.quickContact}
            className={styles.bar}
            data-locanda-bar=""
            style={{ "--bar-columns": bar.length } as CSSProperties}
          >
            {bar.map((item, index) => (
              <a
                key={item.href}
                href={item.href}
                {...external(item.href)}
                className={styles.barLink}
                data-primary={index === 0 ? "" : undefined}
              >
                {item.label}
              </a>
            ))}
          </nav>
        )}
      </div>
      {slots.floating}
    </>
  );
};
export default Layout;

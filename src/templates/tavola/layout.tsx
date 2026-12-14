import type { CSSProperties } from "react";
import { PluginFont } from "@/components/system/plugin-font";
import type { TemplateContext, TemplateModule } from "@/extension";
import { serializeJsonLd } from "@/lib/json-ld";
import { DAYS, SCHEMA_DAYS } from "@/lib/opening-hours/days";
import { mapsUrl } from "@/lib/places";
import { sans, sansExtended, serif, serifExtended } from "./fonts";
import { contactLinks, Footer, Header } from "./parts";
import styles from "./tavola.module.css";
import { external, tavolaOf } from "./tavola";
import "./host.css";

const absolute = (origin: string, href: string) =>
  href.startsWith("/") ? `${origin}${href}` : href;

/** Each location as a schema.org Restaurant: address, hours, cuisine, menu
 * and whether it takes bookings. */
function structuredData(context: TemplateContext) {
  const tavola = tavolaOf(context);
  const { site } = context;
  const origin = site.origin;
  const sameAs = tavola.links
    .map((link) => link.href)
    .filter((href) => href.startsWith("https://"));
  const { cuisine, priceRange } = tavola.options;
  return {
    "@context": "https://schema.org",
    "@graph": tavola.locations.map((location) => {
      const telephone = location.phone ?? tavola.phone;
      const map = mapsUrl(location);
      return {
        "@type": "Restaurant",
        name: location.name,
        url: origin,
        image: absolute(
          origin,
          location.image ??
            tavola.options.heroImage?.src ??
            site.assets.socialPreview,
        ),
        ...(telephone ? { telephone } : {}),
        ...(tavola.email ? { email: tavola.email } : {}),
        ...(cuisine?.length ? { servesCuisine: cuisine } : {}),
        ...(priceRange ? { priceRange } : {}),
        ...(tavola.menuHref
          ? { hasMenu: absolute(origin, tavola.menuHref) }
          : {}),
        acceptsReservations: Boolean(tavola.reserveHref),
        ...(map ? { hasMap: map } : {}),
        ...(sameAs.length ? { sameAs } : {}),
        ...(location.openingHours?.length
          ? {
              openingHoursSpecification: location.openingHours.map((entry) => ({
                "@type": "OpeningHoursSpecification",
                dayOfWeek: DAYS.filter((day) => entry.days.includes(day)).map(
                  (day) => SCHEMA_DAYS[DAYS.indexOf(day)],
                ),
                opens: entry.opens,
                closes: entry.closes,
              })),
            }
          : {}),
        address: {
          "@type": "PostalAddress",
          ...(location.street ? { streetAddress: location.street } : {}),
          ...(location.postalCode ? { postalCode: location.postalCode } : {}),
          addressLocality: location.city,
          ...(location.region ? { addressRegion: location.region } : {}),
          ...(location.country ? { addressCountry: location.country } : {}),
        },
      };
    }),
  };
}

const Layout: TemplateModule["Layout"] = ({ children, context, slots }) => {
  const tavola = tavolaOf(context);
  const call = contactLinks(tavola).find(
    (link) => !link.href.startsWith("mailto:"),
  );
  const bar = [
    tavola.reserveHref && {
      href: tavola.reserveHref,
      label: tavola.copy.reserveShort,
    },
    call && { href: call.href, label: call.short },
  ].filter((item): item is { href: string; label: string } => Boolean(item));
  return (
    <>
      <div
        className={`${sans.variable} ${serif.variable} ${sansExtended.variable} ${serifExtended.variable} ${styles.shell}`}
        data-tavola-palette={tavola.palette}
        data-bar={bar.length ? "" : undefined}
      >
        <PluginFont
          template="tavola"
          family={sans.style.fontFamily}
          heading={serif.style.fontFamily}
        />
        <a href="#content" className={styles.skip}>
          {tavola.copy.skipToContent}
        </a>
        {tavola.locations.length > 0 && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: serializeJsonLd(structuredData(context)),
            }}
          />
        )}
        {slots.top}
        <Header tavola={tavola} />
        {children}
        {slots.languages}
        {slots.footer}
        <Footer tavola={tavola} />
        {bar.length > 0 && (
          <nav
            aria-label={tavola.copy.quickContact}
            className={styles.bar}
            data-tavola-bar=""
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

/** The night palette's paper (tavola.module.css) in both colour schemes; the
 * light palettes keep the author's colour. */
export const browserColors: TemplateModule["browserColors"] = (context) =>
  tavolaOf(context).options.palette === "night"
    ? { light: "#16120f", dark: "#16120f" }
    : {};

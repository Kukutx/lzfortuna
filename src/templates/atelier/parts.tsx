import Link from "next/link";
import { fullAddress, hoursText, mapsUrl, weekOf } from "@/lib/places";
import { MobileMenu } from "./mobile-menu";
import styles from "./atelier.module.css";
import { external, type Atelier, type Location } from "./atelier";

/** The bar on every page: the name, the site's sections and the booking link. */
export function Header({ atelier }: { atelier: Atelier }) {
  const { copy } = atelier;
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link
          href={atelier.home}
          className={styles.brand}
          aria-label={`${atelier.name} — ${copy.backToHomeLabel}`}
        >
          {atelier.name}
        </Link>
        <nav aria-label={copy.mainNavigation} className={styles.nav}>
          {atelier.nav.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>
        {atelier.reserveHref && (
          <a
            href={atelier.reserveHref}
            {...external(atelier.reserveHref)}
            className={`${styles.button} ${styles.headerCta}`}
          >
            {copy.bookShort}
          </a>
        )}
        <MobileMenu
          items={atelier.nav}
          openLabel={copy.openMenu}
          closeLabel={copy.closeMenu}
          navLabel={copy.mobileNavigation}
        />
      </div>
    </header>
  );
}

export type ContactLink = { href: string; label: string; short: string };

/** Call, chat and email links, in the order a client reaches for them. */
export function contactLinks(atelier: Atelier): ContactLink[] {
  const chat = atelier.whatsapp();
  return [
    atelier.phone && {
      href: `tel:${atelier.phone}`,
      label: `${atelier.copy.call} ${atelier.displayPhone}`,
      short: atelier.copy.call,
    },
    chat && {
      href: chat,
      label: atelier.copy.whatsapp,
      short: atelier.copy.whatsapp,
    },
    atelier.email && {
      href: `mailto:${atelier.email}`,
      label: atelier.email,
      short: atelier.copy.email,
    },
  ].filter((link): link is ContactLink => Boolean(link));
}

// The year the site was built; a published site is rebuilt at least yearly.
const YEAR = String(new Date().getFullYear());

export function Footer({ atelier }: { atelier: Atelier }) {
  const { copy } = atelier;
  const legal = atelier.options.legal;
  const address = atelier.primary ? fullAddress(atelier.primary) : "";
  const legalLine = [
    `${copy.copyright.replace("{year}", YEAR)} ${legal?.name || atelier.name}`,
    legal?.vat && `${copy.vatLabel} ${legal.vat}`,
    legal?.registry,
  ].filter(Boolean);
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Link href={atelier.home} className={styles.footerName}>
            {atelier.name}
          </Link>
          {atelier.store.tagline && (
            <p className={styles.footerText}>{atelier.store.tagline}</p>
          )}
          {address && <p className={styles.footerText}>{address}</p>}
        </div>
        <div>
          <p className={styles.footerHeading}>{copy.navContact}</p>
          <ul className={styles.footerList}>
            {contactLinks(atelier).map((link) => (
              <li key={link.href}>
                <a href={link.href} {...external(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
            {atelier.links.map((link) => (
              <li key={link.href}>
                <a href={link.href} {...external(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <nav aria-label={copy.footerNavigation}>
          <p className={styles.footerHeading}>{copy.footerExplore}</p>
          <ul className={styles.footerList}>
            {atelier.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            {atelier.actions.map((action) => (
              <li key={action.href}>
                <a href={action.href}>{action.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className={styles.container}>
        <p className={styles.legal}>
          {legalLine.map((part) => (
            <span key={part}>{part}</span>
          ))}
        </p>
      </div>
    </footer>
  );
}

/** The week from Monday, each day with its openings or "Closed". Without
 * machine-readable hours, the hours as written. */
export function HoursTable({
  location,
  atelier,
}: {
  location: Location;
  atelier: Atelier;
}) {
  const week = weekOf(location, atelier.locale);
  if (!week.length) {
    const text = hoursText(location, atelier.locale);
    if (!text) return null;
    return (
      <p className={styles.hoursText}>
        {text.split("\n").map((line, index) => (
          <span key={index}>{line}</span>
        ))}
      </p>
    );
  }
  return (
    <dl className={styles.hours}>
      {week.map((row) => (
        <div
          key={row.day}
          className={styles.hoursRow}
          data-closed={row.ranges.length ? undefined : ""}
        >
          <dt>{row.name}</dt>
          <dd>
            {row.ranges.length
              ? row.ranges.map((range) => <span key={range}>{range}</span>)
              : atelier.copy.closed}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A location's address with directions, or the note that it is on request. */
export function Address({
  location,
  atelier,
}: {
  location: Location;
  atelier: Atelier;
}) {
  const address = fullAddress(location);
  const map = mapsUrl(location);
  return (
    <div className={styles.address}>
      <p>{address || `${location.city} · ${atelier.copy.addressPending}`}</p>
      {map && (
        <a href={map} {...external(map)} className={styles.textLink}>
          {atelier.copy.directions} ↗
        </a>
      )}
    </div>
  );
}

/** The booking button and every way to get in touch, as one row. */
export function BookingActions({
  atelier,
  inverse = false,
}: {
  atelier: Atelier;
  inverse?: boolean;
}) {
  const primary = inverse ? styles.buttonInverse : styles.button;
  const secondary = inverse
    ? styles.buttonInverseOutline
    : styles.buttonOutline;
  const links = contactLinks(atelier).filter(
    (link) => link.href !== atelier.reserveHref,
  );
  return (
    <div className={styles.actions}>
      {atelier.reserveHref && (
        <a
          href={atelier.reserveHref}
          {...external(atelier.reserveHref)}
          className={`${primary} ${styles.buttonLarge}`}
        >
          {atelier.copy.book}
        </a>
      )}
      {links.map((link) => (
        <a
          key={link.href}
          href={link.href}
          {...external(link.href)}
          className={`${secondary} ${styles.buttonLarge}`}
        >
          {link.label}
        </a>
      ))}
    </div>
  );
}

/** How an appointment goes, numbered; on the home page and the price list. */
export function Steps({ atelier }: { atelier: Atelier }) {
  if (!atelier.steps.length) return null;
  return (
    <section
      id="steps"
      className={`${styles.section} ${styles.stepsSection}`}
      aria-labelledby="steps-title"
    >
      <div className={styles.container}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{atelier.copy.stepsEyebrow}</p>
          <h2 id="steps-title" className={styles.sectionTitle}>
            {atelier.copy.stepsTitle}
          </h2>
        </div>
        <ol className={styles.steps} data-count={atelier.steps.length}>
          {atelier.steps.map((step, index) => (
            <li key={`${index}-${step.title}`} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              {step.detail && <p className={styles.stepText}>{step.detail}</p>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

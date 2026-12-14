import { Fragment } from "react";
import Link from "next/link";
import { fullAddress, hoursText, mapsUrl, weekOf } from "@/lib/places";
import { allergenName, ALLERGENS, tagName, type TavolaCopy } from "./copy";
import { MobileMenu } from "./mobile-menu";
import styles from "./tavola.module.css";
import { external, type Dish, type Location, type Tavola } from "./tavola";

/** The bar on every page: the name, the site's sections and the booking link. */
export function Header({ tavola }: { tavola: Tavola }) {
  const { copy } = tavola;
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link
          href={tavola.home}
          className={styles.brand}
          aria-label={`${tavola.name} — ${copy.backToHomeLabel}`}
        >
          {tavola.name}
        </Link>
        <nav aria-label={copy.mainNavigation} className={styles.nav}>
          {tavola.nav.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>
        {tavola.reserveHref && (
          <a
            href={tavola.reserveHref}
            {...external(tavola.reserveHref)}
            className={`${styles.button} ${styles.headerCta}`}
          >
            {copy.reserveShort}
          </a>
        )}
        <MobileMenu
          items={tavola.nav}
          openLabel={copy.openMenu}
          closeLabel={copy.closeMenu}
          navLabel={copy.mobileNavigation}
        />
      </div>
    </header>
  );
}

/** Call and chat links, in the order a guest reaches for them. */
export function contactLinks(tavola: Tavola) {
  const chat = tavola.whatsapp();
  return [
    tavola.phone && {
      href: `tel:${tavola.phone}`,
      label: `${tavola.copy.call} ${tavola.displayPhone}`,
      short: tavola.copy.call,
    },
    chat && {
      href: chat,
      label: tavola.copy.whatsapp,
      short: tavola.copy.whatsapp,
    },
    tavola.email && {
      href: `mailto:${tavola.email}`,
      label: tavola.email,
      short: tavola.copy.email,
    },
  ].filter((link): link is { href: string; label: string; short: string } =>
    Boolean(link),
  );
}

// The year the site was built; a published site is rebuilt at least yearly.
const YEAR = String(new Date().getFullYear());

export function Footer({ tavola }: { tavola: Tavola }) {
  const { copy } = tavola;
  const legal = tavola.options.legal;
  const year = YEAR;
  const primary = tavola.primary;
  const address = primary ? fullAddress(primary) : "";
  const legalLine = [
    `${copy.copyright.replace("{year}", year)} ${legal?.name || tavola.name}`,
    legal?.vat && `${copy.vatLabel} ${legal.vat}`,
    legal?.registry,
  ].filter(Boolean);
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Link href={tavola.home} className={styles.footerName}>
            {tavola.name}
          </Link>
          {tavola.store.tagline && (
            <p className={styles.footerTagline}>{tavola.store.tagline}</p>
          )}
          {address && <p className={styles.footerText}>{address}</p>}
        </div>
        <div>
          <p className={styles.footerHeading}>{copy.navContact}</p>
          <ul className={styles.footerList}>
            {contactLinks(tavola).map((link) => (
              <li key={link.href}>
                <a href={link.href} {...external(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
            {tavola.links.map((link) => (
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
            {tavola.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            {tavola.actions.map((action) => (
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
  tavola,
}: {
  location: Location;
  tavola: Tavola;
}) {
  const week = weekOf(location, tavola.locale);
  if (!week.length) {
    const text = hoursText(location, tavola.locale);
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
              : tavola.copy.closed}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A location's address with directions, or the note that it is on request. */
export function Address({
  location,
  tavola,
}: {
  location: Location;
  tavola: Tavola;
}) {
  const address = fullAddress(location);
  const map = mapsUrl(location);
  return (
    <div className={styles.address}>
      <p>{address || `${location.city} · ${tavola.copy.addressPending}`}</p>
      {map && (
        <a href={map} {...external(map)} className={styles.textLink}>
          {tavola.copy.directions} ↗
        </a>
      )}
    </div>
  );
}

/** A dish's price, or each of its sizes. */
export function Price({
  dish,
  format,
}: {
  dish: Dish;
  format: (price: number) => string;
}) {
  const prices = dish.prices?.length
    ? dish.prices.map((size) => `${size.label} ${format(size.price)}`)
    : dish.price !== undefined
      ? [format(dish.price)]
      : [];
  if (!prices.length) return null;
  return (
    <span className={styles.price}>
      {prices.map((text, index) => (
        <Fragment key={index}>
          {index > 0 && " · "}
          <span className={styles.priceSize}>{text}</span>
        </Fragment>
      ))}
      {dish.priceNote && (
        <span className={styles.priceNote}> {dish.priceNote}</span>
      )}
    </span>
  );
}

/** Diet and kitchen tags; the frozen mark is the asterisk after the name. */
export function DishTags({ dish, copy }: { dish: Dish; copy: TavolaCopy }) {
  const tags = (dish.tags ?? []).filter((tag) => tag !== "frozen");
  if (!tags.length) return null;
  return (
    <ul className={styles.tags}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag} data-tag={tag}>
          {tagName(copy, tag)}
        </li>
      ))}
    </ul>
  );
}

/** Allergen numbers as the EU list orders them, with their names for
 * assistive technology and on hover. */
export function Allergens({ dish, copy }: { dish: Dish; copy: TavolaCopy }) {
  const list = ALLERGENS.filter((id) => dish.allergens?.includes(id));
  if (!list.length) return null;
  const names = list.map((id) => allergenName(copy, id));
  return (
    <p className={styles.allergens}>
      <span className={styles.visuallyHidden}>
        {copy.allergensOf} {names.join(", ")}
      </span>
      <span aria-hidden="true" title={names.join(", ")}>
        {copy.allergensOf}{" "}
        {list.map((id) => ALLERGENS.indexOf(id) + 1).join(" · ")}
      </span>
    </p>
  );
}

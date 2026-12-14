import Link from "next/link";
import {
  Accessibility,
  AirVent,
  Armchair,
  Baby,
  Bath,
  Bike,
  Coffee,
  CookingPot,
  EvCharger,
  Flame,
  Mountain,
  PawPrint,
  SquareParking,
  Trees,
  Waves,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { fullAddress, hoursText, mapsUrl, weekOf } from "@/lib/places";
import { MobileMenu } from "./mobile-menu";
import styles from "./locanda.module.css";
import {
  external,
  guestsLabel,
  registrationCodes,
  sizeLabel,
  type Amenity,
  type Locanda,
  type Location,
  type Room,
} from "./locanda";

/** The bar on every page: the name, the site's sections and the dates link. */
export function Header({ locanda }: { locanda: Locanda }) {
  const { copy } = locanda;
  return (
    <header className={styles.header}>
      <div className={`${styles.container} ${styles.headerInner}`}>
        <Link
          href={locanda.home}
          className={styles.brand}
          aria-label={`${locanda.name} — ${copy.backToHomeLabel}`}
        >
          {locanda.name}
        </Link>
        <nav aria-label={copy.mainNavigation} className={styles.nav}>
          {locanda.nav.map((item) => (
            <a key={item.href} href={item.href} className={styles.navLink}>
              {item.label}
            </a>
          ))}
        </nav>
        {locanda.reserveHref && (
          <a
            href={locanda.reserveHref}
            {...external(locanda.reserveHref)}
            className={`${styles.button} ${styles.headerCta}`}
          >
            {copy.bookShort}
          </a>
        )}
        <MobileMenu
          items={locanda.nav}
          openLabel={copy.openMenu}
          closeLabel={copy.closeMenu}
          navLabel={copy.mobileNavigation}
        />
      </div>
    </header>
  );
}

export type ContactLink = { href: string; label: string; short: string };

/** Call, chat and email links, in the order a guest reaches for them. */
export function contactLinks(locanda: Locanda): ContactLink[] {
  const chat = locanda.whatsapp();
  return [
    locanda.phone && {
      href: `tel:${locanda.phone}`,
      label: `${locanda.copy.call} ${locanda.displayPhone}`,
      short: locanda.copy.call,
    },
    chat && {
      href: chat,
      label: locanda.copy.whatsapp,
      short: locanda.copy.whatsapp,
    },
    locanda.email && {
      href: `mailto:${locanda.email}`,
      label: locanda.email,
      short: locanda.copy.email,
    },
  ].filter((link): link is ContactLink => Boolean(link));
}

// The year the site was built; a published site is rebuilt at least yearly.
const YEAR = String(new Date().getFullYear());

export function Footer({ locanda }: { locanda: Locanda }) {
  const { copy, legal } = locanda;
  const address = locanda.primary ? fullAddress(locanda.primary) : "";
  const legalLine = [
    `${copy.copyright.replace("{year}", YEAR)} ${legal.name || locanda.name}`,
    legal.vat && `${copy.vatLabel} ${legal.vat}`,
    legal.registry,
    ...registrationCodes(locanda).map(({ label, code }) => `${label} ${code}`),
  ].filter((part): part is string => Boolean(part));
  return (
    <footer className={styles.footer}>
      <div className={`${styles.container} ${styles.footerGrid}`}>
        <div className={styles.footerBrand}>
          <Link href={locanda.home} className={styles.footerName}>
            {locanda.name}
          </Link>
          {locanda.store.tagline && (
            <p className={styles.footerText}>{locanda.store.tagline}</p>
          )}
          {address && <p className={styles.footerText}>{address}</p>}
        </div>
        <div>
          <p className={styles.footerHeading}>{copy.navContact}</p>
          <ul className={styles.footerList}>
            {contactLinks(locanda).map((link) => (
              <li key={link.href}>
                <a href={link.href} {...external(link.href)}>
                  {link.label}
                </a>
              </li>
            ))}
            {locanda.links.map((link) => (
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
            {locanda.nav.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
            {locanda.actions.map((action) => (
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
  locanda,
}: {
  location: Location;
  locanda: Locanda;
}) {
  const week = weekOf(location, locanda.locale);
  if (!week.length) {
    const text = hoursText(location, locanda.locale);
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
              : locanda.copy.closed}
          </dd>
        </div>
      ))}
    </dl>
  );
}

/** A location's address with directions, or the note that it is on request. */
export function Address({
  location,
  locanda,
}: {
  location: Location;
  locanda: Locanda;
}) {
  const address = fullAddress(location);
  const map = mapsUrl(location);
  return (
    <div className={styles.address}>
      <p>{address || `${location.city} · ${locanda.copy.addressPending}`}</p>
      {map && (
        <a href={map} {...external(map)} className={styles.textLink}>
          {locanda.copy.directions} ↗
        </a>
      )}
    </div>
  );
}

/** The dates button and every way to get in touch, as one row. */
export function BookingActions({
  locanda,
  inverse = false,
}: {
  locanda: Locanda;
  inverse?: boolean;
}) {
  const primary = inverse ? styles.buttonInverse : styles.button;
  const secondary = inverse
    ? styles.buttonInverseOutline
    : styles.buttonOutline;
  const links = contactLinks(locanda).filter(
    (link) => link.href !== locanda.reserveHref,
  );
  return (
    <div className={styles.actions}>
      {locanda.reserveHref && (
        <a
          href={locanda.reserveHref}
          {...external(locanda.reserveHref)}
          className={`${primary} ${styles.buttonLarge}`}
        >
          {locanda.copy.book}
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

/** Guests, beds and floor area, as a short line under a room's name. */
export function RoomFacts({ room, locanda }: { room: Room; locanda: Locanda }) {
  const facts = [
    room.guests && guestsLabel(locanda.copy, room.guests),
    room.beds,
    room.size && sizeLabel(locanda.copy, room.size, locanda.locale),
  ].filter((fact): fact is string => Boolean(fact));
  if (!facts.length) return null;
  return (
    <ul className={styles.roomFacts}>
      {facts.map((fact) => (
        <li key={fact}>{fact}</li>
      ))}
    </ul>
  );
}

const AMENITY_ICON: Record<NonNullable<Amenity["icon"]>, LucideIcon> = {
  wifi: Wifi,
  breakfast: Coffee,
  parking: SquareParking,
  garden: Trees,
  terrace: Armchair,
  pool: Waves,
  "air-conditioning": AirVent,
  heating: Flame,
  pets: PawPrint,
  accessible: Accessibility,
  bikes: Bike,
  kitchen: CookingPot,
  family: Baby,
  "ev-charging": EvCharger,
  spa: Bath,
  view: Mountain,
};

/** What the house offers, each with its icon or a plain mark. */
export function Amenities({ locanda }: { locanda: Locanda }) {
  if (!locanda.amenities.length) return null;
  return (
    <ul className={styles.amenities}>
      {locanda.amenities.map((amenity) => {
        const Icon = amenity.icon && AMENITY_ICON[amenity.icon];
        return (
          <li key={amenity.label} className={styles.amenity}>
            <span className={styles.amenityIcon} aria-hidden="true">
              {Icon ? (
                <Icon size={20} strokeWidth={1.5} />
              ) : (
                <span className={styles.amenityMark} />
              )}
            </span>
            <span className={styles.amenityText}>
              <span className={styles.amenityLabel}>{amenity.label}</span>
              {amenity.detail && (
                <span className={styles.amenityDetail}>{amenity.detail}</span>
              )}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

/** Arrival and departure in large type, with the notes guests need. */
export function Stay({ locanda }: { locanda: Locanda }) {
  if (!locanda.hasStay) return null;
  const { copy, stay } = locanda;
  const notes = stay.notes ?? [];
  return (
    <section
      id="stay"
      className={`${styles.section} ${styles.stay}`}
      aria-labelledby="stay-title"
    >
      <div className={`${styles.container} ${styles.stayGrid}`}>
        <div className={styles.sectionHead}>
          <p className={styles.eyebrow}>{copy.stayEyebrow}</p>
          <h2 id="stay-title" className={styles.sectionTitle}>
            {copy.stayTitle}
          </h2>
          {(stay.checkIn || stay.checkOut) && (
            <dl className={styles.times}>
              {stay.checkIn && (
                <div>
                  <dt>{copy.checkIn}</dt>
                  <dd>{stay.checkIn}</dd>
                </div>
              )}
              {stay.checkOut && (
                <div>
                  <dt>{copy.checkOut}</dt>
                  <dd>{stay.checkOut}</dd>
                </div>
              )}
            </dl>
          )}
        </div>
        {notes.length > 0 && (
          <div>
            <h3 className={styles.subTitle}>{copy.houseRules}</h3>
            <ul className={styles.notes}>
              {notes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}

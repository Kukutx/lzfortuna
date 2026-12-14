import type { StoreView, TemplateContext } from "@/extension";
import { localizeHref } from "@/i18n/site";
import { tagHref } from "@/blog/taxonomy.mjs";
import manifest from "./manifest.json";
import { locandaCopy, type LocandaCopy } from "./copy";

export type Location = StoreView["locations"][number];
export type NavItem = { href: string; label: string };

type Image = { src: string; alt: string };
export type Amenity = {
  label: string;
  detail?: string;
  icon?: (typeof AMENITY_ICONS)[number];
};
export type Room = {
  id: string;
  name: string;
  summary?: string;
  guests?: number;
  beds?: string;
  size?: number;
  features?: string[];
  price?: string;
  priceNote?: string;
  images?: Image[];
};
export type LocandaOptions = {
  roomsPath?: string;
  palette?: "linen" | "clay" | "night";
  reserveHref?: string;
  lodgingType?: string;
  priceRange?: string;
  heroImage?: Image;
  intro?: { title?: string; text: string };
  rooms?: Room[];
  amenities?: Amenity[];
  stay?: { checkIn?: string; checkOut?: string; notes?: string[] };
  around?: { name: string; distance?: string; text?: string }[];
  gallery?: (Image & { caption?: string })[];
  quotes?: { text: string; author: string; source?: string }[];
  faqs?: { question: string; answer: string }[];
  legal?: {
    name?: string;
    vat?: string;
    registry?: string;
    cin?: string;
    cir?: string;
  };
  labels?: Partial<LocandaCopy>;
};

export const AMENITY_ICONS = [
  "wifi",
  "breakfast",
  "parking",
  "garden",
  "terrace",
  "pool",
  "air-conditioning",
  "heating",
  "pets",
  "accessible",
  "bikes",
  "kitchen",
  "family",
  "ev-charging",
  "spa",
  "view",
] as const;

const roomsPage = manifest.pages.find((page) => page.id === "rooms")!;

/** Plugin actions Locanda names in its own words; any other action keeps the
 * title its plugin gives it. */
const ACTION_LABELS: Record<string, keyof LocandaCopy> = {
  book: "book",
  "contact-form": "writeToUs",
  cookies: "cookieSettings",
};

// External links open in a new tab; tel:, mailto:, hashes and site paths do not.
export { external } from "@/lib/links";

/** Everything a view needs, read once from the published profile. */
export function locandaOf(context: TemplateContext) {
  const options = context.options as LocandaOptions;
  const store = context.store;
  const locale = context.language.locale;
  // Links to the site's own pages stay in the page's language.
  const local = (href: string) => localizeHref(href, context.language);
  const copy = locandaCopy(locale, options.labels);
  const contact = store.contact ?? {};
  const chatBase = contact.whatsapp
    ? `https://wa.me/${contact.whatsapp.slice(1)}`
    : undefined;
  const whatsapp = (message?: string) =>
    chatBase &&
    (message ? `${chatBase}?text=${encodeURIComponent(message)}` : chatBase);
  const phone =
    contact.phone ?? store.locations.find((place) => place.phone)?.phone;
  const displayPhone = (contact.phone && contact.displayPhone) || phone;
  const rooms = options.rooms ?? [];
  const roomsHref = rooms.length
    ? local(`/${options.roomsPath || roomsPage.path}`)
    : undefined;
  const actions = context.pluginLinks.filter((link) => link.kind === "action");
  const bookingAction = actions.find((link) => link.path === "book");
  // "Check availability": the author's own link, else the booking form, else
  // a chat with the question started, else a call.
  const ownHref =
    (options.reserveHref && local(options.reserveHref)) || bookingAction?.href;
  const reserveHref =
    ownHref ||
    whatsapp(copy.bookMessage) ||
    (phone ? `tel:${phone}` : undefined);
  // The same for one room; a chat names the room in the message it starts.
  const reserveRoom = (room: Room) =>
    ownHref ||
    whatsapp(`${room.name} · ${copy.bookMessage}`) ||
    (phone ? `tel:${phone}` : undefined);

  const amenities = options.amenities ?? [];
  const stay = options.stay ?? {};
  const around = options.around ?? [];
  const gallery = options.gallery ?? [];
  const hasStay = Boolean(stay.checkIn || stay.checkOut || stay.notes?.length);
  const blog = local("/blogs");
  const nav: NavItem[] = [
    ...(roomsHref ? [{ href: roomsHref, label: copy.navRooms }] : []),
    ...(amenities.length || options.intro
      ? [{ href: local("/#house"), label: copy.navHouse }]
      : []),
    ...(hasStay ? [{ href: local("/#stay"), label: copy.navStay }] : []),
    ...(around.length
      ? [{ href: local("/#around"), label: copy.navAround }]
      : []),
    ...(store.locations.length
      ? [{ href: local("/#stores"), label: copy.navVisit }]
      : []),
    { href: local("/#contact"), label: copy.navContact },
    ...(context.capabilities.writing
      ? [{ href: blog, label: copy.navWriting }]
      : []),
  ];

  return {
    copy,
    locale,
    name: context.site.identity.name,
    palette: options.palette ?? "linen",
    options,
    store,
    locations: store.locations,
    primary:
      store.locations.find((place) => place.primary) ?? store.locations[0],
    timeZone: context.site.location.timeZone,
    whatsapp,
    phone,
    displayPhone,
    email: contact.email,
    links: contact.links ?? [],
    home: local("/"),
    blog,
    tag: (label: string) => local(tagHref(label)),
    roomsHref,
    roomHref: (id: string) => (roomsHref ? `${roomsHref}#${id}` : undefined),
    rooms,
    amenities,
    stay,
    hasStay,
    around,
    gallery,
    quotes: options.quotes ?? [],
    faqs: options.faqs ?? [],
    legal: options.legal ?? {},
    reserveHref,
    reserveRoom,
    /** Footer links to what the enabled plugins open, in the site's words. */
    actions: actions.map((link) => ({
      href: link.href,
      label: ACTION_LABELS[link.path]
        ? copy[ACTION_LABELS[link.path]]
        : link.title,
    })),
    nav,
  };
}

export type Locanda = ReturnType<typeof locandaOf>;

/** "{count} guests", or one guest. */
export function guestsLabel(copy: LocandaCopy, count: number) {
  return count === 1
    ? copy.oneGuest
    : copy.guests.replace("{count}", String(count));
}

/** A room's size in the page's number format. */
export function sizeLabel(copy: LocandaCopy, size: number, locale: string) {
  return copy.size.replace(
    "{size}",
    new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }).format(size),
  );
}

type Segment = TemplateContext["introduction"]["summary"][number];

/** Rich hero text as plain words: brands keep their names, icons are dropped. */
export function plainText(segments: readonly Segment[]) {
  return segments
    .map((segment) => ("text" in segment ? segment.text : segment.brand.name))
    .join("")
    .trim();
}

/** The registration codes Italian accommodation must show wherever it is
 * advertised (CIN, and CIR where the region has one), labelled. */
export function registrationCodes(locanda: Locanda) {
  const { legal, copy } = locanda;
  return [
    legal.cin && { label: copy.cinLabel, code: legal.cin },
    legal.cir && { label: copy.cirLabel, code: legal.cir },
  ].filter((entry): entry is { label: string; code: string } => Boolean(entry));
}

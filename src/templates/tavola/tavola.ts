import type { StoreView, TemplateContext } from "@/extension";
import { localizeHref } from "@/i18n/site";
import manifest from "./manifest.json";
import {
  tavolaCopy,
  type Allergen,
  type DishTag,
  type TavolaCopy,
} from "./copy";

export type Location = StoreView["locations"][number];
export type NavItem = { href: string; label: string };

type Image = { src: string; alt: string };
export type Dish = {
  name: string;
  description?: string;
  price?: number;
  prices?: { label: string; price: number }[];
  priceNote?: string;
  tags?: DishTag[];
  allergens?: Allergen[];
  featured?: boolean;
};
export type MenuSection = {
  id: string;
  title: string;
  note?: string;
  items: Dish[];
};
export type TavolaOptions = {
  menuPath?: string;
  palette?: "terracotta" | "olive" | "night";
  cuisine?: string[];
  priceRange?: string;
  reserveHref?: string;
  heroImage?: Image;
  story?: { title: string; text: string; signature?: string; image?: Image };
  quotes?: { text: string; author: string; source?: string }[];
  menu?: {
    title?: string;
    intro?: string;
    note?: string;
    currency?: string;
    download?: string;
    sections: MenuSection[];
  };
  featuredLimit?: number;
  legal?: { name?: string; vat?: string; registry?: string };
  labels?: Partial<TavolaCopy>;
};

const menuPage = manifest.pages.find((page) => page.id === "menu")!;

/** Plugin actions Tavola names in its own words; any other action keeps the
 * title its plugin gives it. */
const ACTION_LABELS: Record<string, keyof TavolaCopy> = {
  book: "reserve",
  "contact-form": "writeToUs",
  cookies: "cookieSettings",
};

// External links open in a new tab; tel:, mailto:, hashes and site paths do not.
export { external } from "@/lib/links";

/** Everything a view needs, read once from the published profile. */
export function tavolaOf(context: TemplateContext) {
  const options = context.options as TavolaOptions;
  const store = context.store;
  const locale = context.language.locale;
  // Links to the site's own pages stay in the page's language.
  const local = (href: string) => localizeHref(href, context.language);
  const copy = tavolaCopy(locale, options.labels);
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
  const sections = options.menu?.sections ?? [];
  const menuHref = sections.length
    ? local(`/${options.menuPath || menuPage.path}`)
    : undefined;
  const actions = context.pluginLinks.filter((link) => link.kind === "action");
  const bookingAction = actions.find((link) => link.path === "book");

  // "Book a table": the author's own link, else the booking form, else a chat
  // with the request started, else a call.
  const reserveHref =
    (options.reserveHref && local(options.reserveHref)) ||
    bookingAction?.href ||
    whatsapp(copy.reserveMessage) ||
    (phone ? `tel:${phone}` : undefined);

  const hasStory = Boolean(options.story);
  const nav: NavItem[] = [
    ...(menuHref ? [{ href: menuHref, label: copy.navMenu }] : []),
    ...(hasStory ? [{ href: local("/#story"), label: copy.navStory }] : []),
    ...(store.locations.length
      ? [{ href: local("/#stores"), label: copy.navVisit }]
      : []),
    { href: local("/#contact"), label: copy.navContact },
    ...(context.capabilities.writing
      ? [{ href: "/blogs", label: copy.navWriting }]
      : []),
  ];

  const allDishes = sections.flatMap((section) => section.items);
  const featuredLimit = options.featuredLimit ?? 6;

  return {
    copy,
    locale,
    name: context.site.identity.name,
    palette: options.palette ?? "terracotta",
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
    menuHref,
    sections,
    currency: options.menu?.currency ?? "EUR",
    featured: allDishes.filter((dish) => dish.featured).slice(0, featuredLimit),
    reserveHref,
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

export type Tavola = ReturnType<typeof tavolaOf>;

/** Prices as the locale writes them. Whole prices drop the decimals only when
 * every price on the menu is whole, so one menu never mixes "12" and "9,50". */
export function priceFormat(tavola: Tavola) {
  const all = tavola.sections.flatMap((section) =>
    section.items.flatMap((dish) => [
      ...(dish.price !== undefined ? [dish.price] : []),
      ...(dish.prices ?? []).map((size) => size.price),
    ]),
  );
  const whole = all.every((price) => Number.isInteger(price));
  let format: Intl.NumberFormat;
  try {
    format = new Intl.NumberFormat(tavola.locale, {
      style: "currency",
      currency: tavola.currency,
      minimumFractionDigits: whole ? 0 : 2,
      maximumFractionDigits: 2,
    });
  } catch {
    format = new Intl.NumberFormat("en", {
      style: "currency",
      currency: "EUR",
    });
  }
  return (price: number) => format.format(price);
}

/** Paragraphs separated by a blank line. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((part) => part.trim())
    .filter(Boolean);

type Segment = TemplateContext["introduction"]["summary"][number];

/** Rich hero text as plain words: brands keep their names, icons are dropped. */
export function plainText(segments: readonly Segment[]) {
  return segments
    .map((segment) => ("text" in segment ? segment.text : segment.brand.name))
    .join("")
    .trim();
}

import type { StoreView, TemplateContext } from "@/extension";
import { localizeHref } from "@/i18n/site";
import manifest from "./manifest.json";
import { atelierCopy, type AtelierCopy } from "./copy";

export type Location = StoreView["locations"][number];
export type NavItem = { href: string; label: string };

type Image = { src: string; alt: string };
export type AtelierOptions = {
  pricesPath?: string;
  palette?: "sand" | "sage" | "ink";
  reserveHref?: string;
  businessType?: string;
  priceRange?: string;
  heroImage?: Image;
  servicesPreview?: number;
  steps?: { title: string; detail?: string }[];
  team?: { name: string; role?: string; bio?: string; image?: Image }[];
  gallery?: (Image & { caption?: string })[];
  quotes?: { text: string; author: string; source?: string }[];
  faqs?: { question: string; answer: string }[];
  legal?: { name?: string; vat?: string; registry?: string };
  labels?: Partial<AtelierCopy>;
};

const pricesPage = manifest.pages.find((page) => page.id === "prices")!;

/** Plugin actions Atelier names in its own words; any other action keeps the
 * title its plugin gives it. */
const ACTION_LABELS: Record<string, keyof AtelierCopy> = {
  book: "book",
  "contact-form": "writeToUs",
  cookies: "cookieSettings",
};

// External links open in a new tab; tel:, mailto:, hashes and site paths do not.
export { external } from "@/lib/links";

/** Everything a view needs, read once from the published profile. */
export function atelierOf(context: TemplateContext) {
  const options = context.options as AtelierOptions;
  const store = context.store;
  const locale = context.language.locale;
  // Links to the site's own pages stay in the page's language.
  const local = (href: string) => localizeHref(href, context.language);
  const copy = atelierCopy(locale, options.labels);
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
  const pricesHref = store.services
    ? local(`/${options.pricesPath || pricesPage.path}`)
    : undefined;
  const actions = context.pluginLinks.filter((link) => link.kind === "action");
  const bookingAction = actions.find((link) => link.path === "book");
  // "Book an appointment": the author's own link, else the booking form, else
  // a chat with the request started, else a call.
  const reserveHref =
    (options.reserveHref && local(options.reserveHref)) ||
    bookingAction?.href ||
    whatsapp(copy.bookMessage) ||
    (phone ? `tel:${phone}` : undefined);

  const team = options.team ?? [];
  const gallery = options.gallery ?? [];
  const nav: NavItem[] = [
    ...(pricesHref ? [{ href: pricesHref, label: copy.navPrices }] : []),
    ...(team.length ? [{ href: local("/#team"), label: copy.navTeam }] : []),
    ...(gallery.length ? [{ href: local("/#work"), label: copy.navWork }] : []),
    ...(store.locations.length
      ? [{ href: local("/#stores"), label: copy.navVisit }]
      : []),
    { href: local("/#contact"), label: copy.navContact },
    ...(context.capabilities.writing
      ? [{ href: "/blogs", label: copy.navWriting }]
      : []),
  ];

  return {
    copy,
    locale,
    name: context.site.identity.name,
    palette: options.palette ?? "sand",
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
    pricesHref,
    servicesPreview: options.servicesPreview ?? 4,
    steps: options.steps ?? [],
    team,
    gallery,
    quotes: options.quotes ?? [],
    faqs: options.faqs ?? [],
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

export type Atelier = ReturnType<typeof atelierOf>;

/** A person's initials, for the portrait a team member without a photo gets. */
export const initials = (name: string) =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]!.toLocaleUpperCase())
    .join("");

type Segment = TemplateContext["introduction"]["summary"][number];

/** Rich hero text as plain words: brands keep their names, icons are dropped. */
export function plainText(segments: readonly Segment[]) {
  return segments
    .map((segment) => ("text" in segment ? segment.text : segment.brand.name))
    .join("")
    .trim();
}

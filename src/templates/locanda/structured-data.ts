import type { TemplateContext } from "@/extension";
import { DAYS, SCHEMA_DAYS } from "@/lib/opening-hours/days";
import { mapsUrl } from "@/lib/places";
import { locandaOf } from "./locanda";

const absolute = (origin: string, href: string) =>
  href.startsWith("/") ? `${origin}${href}` : href;

/** The first or last HH:MM in a time written for guests ("15:00–20:00",
 * "entro le 10:30"), as schema.org's checkinTime and checkoutTime want it. */
export function clockTime(text: string | undefined, which: "first" | "last") {
  const times = text?.match(/\b([01]?\d|2[0-3])[:.]([0-5]\d)\b/g) ?? [];
  const time = which === "first" ? times[0] : times.at(-1);
  if (!time) return undefined;
  const [hours, minutes] = time.split(/[:.]/);
  return `${hours!.padStart(2, "0")}:${minutes}`;
}

/** Each location as a schema.org lodging of the chosen type, with its
 * address, reception hours, arrival and departure times, what it offers and
 * its rooms. The home page adds its questions. */
export function structuredData(context: TemplateContext) {
  const locanda = locandaOf(context);
  const { site } = context;
  const origin = site.origin;
  const sameAs = locanda.links
    .map((link) => link.href)
    .filter((href) => href.startsWith("https://"));
  const { lodgingType, priceRange, heroImage } = locanda.options;
  const checkinTime = clockTime(locanda.stay.checkIn, "first");
  const checkoutTime = clockTime(locanda.stay.checkOut, "last");
  const amenityFeature = locanda.amenities.map((amenity) => ({
    "@type": "LocationFeatureSpecification",
    name: amenity.label,
    value: true,
  }));
  const rooms = locanda.rooms.map((room) => ({
    "@type": "HotelRoom",
    name: room.name,
    ...(room.summary ? { description: room.summary } : {}),
    ...(room.beds ? { bed: room.beds } : {}),
    ...(room.guests
      ? {
          occupancy: {
            "@type": "QuantitativeValue",
            maxValue: room.guests,
          },
        }
      : {}),
    ...(room.size
      ? {
          floorSize: {
            "@type": "QuantitativeValue",
            value: room.size,
            unitCode: "MTK",
          },
        }
      : {}),
    ...(room.images?.[0]
      ? { image: absolute(origin, room.images[0].src) }
      : {}),
    ...(locanda.roomHref(room.id)
      ? { url: absolute(origin, locanda.roomHref(room.id)!) }
      : {}),
  }));
  const places = locanda.locations.map((location) => {
    const telephone = location.phone ?? locanda.phone;
    const map = mapsUrl(location);
    return {
      "@type": lodgingType ?? "BedAndBreakfast",
      name: location.name,
      url: origin,
      image: absolute(
        origin,
        location.image ?? heroImage?.src ?? site.assets.socialPreview,
      ),
      ...(telephone ? { telephone } : {}),
      ...(locanda.email ? { email: locanda.email } : {}),
      ...(priceRange ? { priceRange } : {}),
      ...(checkinTime ? { checkinTime } : {}),
      ...(checkoutTime ? { checkoutTime } : {}),
      ...(amenityFeature.length ? { amenityFeature } : {}),
      ...(locanda.amenities.some((amenity) => amenity.icon === "pets")
        ? { petsAllowed: true }
        : {}),
      ...(rooms.length
        ? { numberOfRooms: rooms.length, containsPlace: rooms }
        : {}),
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
  });
  return {
    "@context": "https://schema.org",
    "@graph": places,
  };
}

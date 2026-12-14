// Wording and links for a business's places, shared by store templates and
// plugins: the address as one line, a map search, directions and the hours
// as visitors read them. Works on any object shaped like a store location.
import {
  DAYS,
  dayName,
  openingsOn,
  timeOf,
  type Day,
} from "@/lib/opening-hours/days";

export type Place = {
  name?: string;
  mapName?: string;
  street?: string;
  postalCode?: string;
  city: string;
  region?: string;
  country?: string;
  hours?: string;
  openingHours?: readonly {
    days: readonly Day[];
    opens: string;
    closes: string;
  }[];
};
type Location = Place;

/** "Street, 00000 City (XX)"; empty while the street is unknown. */
export function fullAddress(location: Location): string {
  if (!location.street) return "";
  const place = [location.postalCode, location.city].filter(Boolean).join(" ");
  return `${location.street}, ${place}${location.region ? ` (${location.region})` : ""}`;
}

/** A map search for a location, only once its street is known. The name it
 * goes by on maps finds the shop itself, so it leads the search when set. */
export function mapsUrl(location: Location): string | undefined {
  if (!location.street) return undefined;
  const query = location.mapName
    ? [location.mapName, location.city]
    : [
        location.street,
        [location.postalCode, location.city].filter(Boolean).join(" "),
        location.region,
      ].filter(Boolean);
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query.join(", "))}`;
}

/** Hours as written, or, without that, as the machine-readable hours read:
 * one line for each set of days, then its time ranges. */
export function hoursText(location: Location, locale: string): string {
  if (location.hours) return location.hours;
  const groups = new Map<string, string[]>();
  for (const entry of location.openingHours ?? []) {
    const days = DAYS.filter((day) => entry.days.includes(day));
    const key = days.join(",");
    groups.set(key, [
      ...(groups.get(key) ?? []),
      `${entry.opens}–${entry.closes}`,
    ]);
  }
  const lines: string[] = [];
  for (const [key, ranges] of groups) {
    const days = key.split(",") as Day[];
    const runs: Day[][] = [];
    for (const day of days) {
      const last = runs.at(-1);
      if (last && DAYS.indexOf(last.at(-1)!) + 1 === DAYS.indexOf(day))
        last.push(day);
      else runs.push([day]);
    }
    const label = runs
      .map((run) =>
        run.length > 2
          ? `${dayName(run[0], locale)}–${dayName(run.at(-1)!, locale)}`
          : run.map((day) => dayName(day, locale)).join(", "),
      )
      .join(", ");
    lines.push(
      label.charAt(0).toLocaleUpperCase(locale) + label.slice(1),
      ...ranges.sort(),
    );
  }
  return lines.join("\n");
}

/** Directions to a point, in the apps visitors use. */
export function directionsUrls(
  latitude: number,
  longitude: number,
  label?: string,
) {
  const point = `${latitude},${longitude}`;
  return {
    google: `https://www.google.com/maps/dir/?api=1&destination=${point}`,
    apple: `https://maps.apple.com/?daddr=${point}${label ? `&q=${encodeURIComponent(label)}` : ""}`,
    osm: `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`,
  };
}

/** The week from Monday as an hours table reads it: each day's name in the
 * site language, capitalised, with its openings as "12:30–14:30" (none when
 * closed). Empty without machine-readable hours. */
export function weekOf(location: Location, locale: string) {
  const entries = location.openingHours ?? [];
  if (!entries.length) return [];
  return DAYS.map((day) => {
    const name = dayName(day, locale);
    return {
      day,
      name: name.charAt(0).toLocaleUpperCase(locale) + name.slice(1),
      ranges: openingsOn(entries, day).map(
        (opening) => `${timeOf(opening.opens)}–${timeOf(opening.closes)}`,
      ),
    };
  });
}

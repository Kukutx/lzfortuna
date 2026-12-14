// Dates for a stay request: which arrival and departure days a visitor may
// ask for, how many nights that is, and whether the place is closed on one
// of them. Days are ISO dates ("YYYY-MM-DD") in the business's time zone,
// which compare correctly as text. Pure, so the form and the tests share it.
import {
  addDays,
  isoDate,
  parseIsoDate,
  wallClock,
} from "@/lib/opening-hours/calendar";

export type DayRange = { first: string; last: string };
export type StayRules = {
  /** Minutes of notice before the arrival day starts counting. */
  notice: number;
  /** Days ahead, today included, an arrival may fall on. */
  horizon: number;
  nights: { min: number; max: number };
  /** Nights the place does not take guests. */
  closedDates?: readonly string[];
};

/** The arrival days a visitor can ask for: from the day `notice` minutes
 * from now falls on, to the last day of the horizon. Null when none is left. */
export function arrivalRange(
  rules: Pick<StayRules, "notice" | "horizon">,
  timeZone: string,
  now: Date,
): DayRange | null {
  const today = wallClock(now, timeZone);
  const earliest = wallClock(
    new Date(now.getTime() + rules.notice * 60000),
    timeZone,
  );
  if (!today || !earliest || rules.horizon < 1) return null;
  const first = isoDate(earliest.date);
  const last = isoDate(addDays(today.date, rules.horizon - 1));
  return first <= last ? { first, last } : null;
}

/** The departure days that keep a stay within its minimum and maximum
 * number of nights. */
export function departureRange(
  arrival: string,
  nights: StayRules["nights"],
): DayRange | null {
  const date = parseIsoDate(arrival);
  if (!date) return null;
  return {
    first: isoDate(addDays(date, nights.min)),
    last: isoDate(addDays(date, Math.max(nights.min, nights.max))),
  };
}

/** Nights between two days; 0 when either is not a date. */
export function nightsBetween(arrival: string, departure: string) {
  const from = parseIsoDate(arrival);
  const to = parseIsoDate(departure);
  if (!from || !to) return 0;
  const utc = (date: typeof from) =>
    Date.UTC(date.year, date.month - 1, date.day);
  return Math.round((utc(to) - utc(from)) / 86400000);
}

/** The first night of a stay on which the place is closed, if any. */
export function closedNight(
  arrival: string,
  departure: string,
  closedDates: readonly string[] = [],
) {
  return closedDates
    .filter((date) => arrival <= date && date < departure)
    .toSorted()[0];
}

export type StayProblem =
  | { field: "arrival"; reason: "missing" | "outside" }
  | { field: "departure"; reason: "missing" | "before" | "length" }
  | { field: "departure"; reason: "closed"; date: string };

/** What is wrong with the dates of a stay, or null when they can be asked
 * for. Arrival problems come first. */
export function checkStay(
  arrival: string,
  departure: string,
  rules: StayRules,
  arrivals: DayRange | null,
): StayProblem | null {
  if (!parseIsoDate(arrival)) return { field: "arrival", reason: "missing" };
  if (!arrivals || arrival < arrivals.first || arrival > arrivals.last)
    return { field: "arrival", reason: "outside" };
  if (!parseIsoDate(departure))
    return { field: "departure", reason: "missing" };
  const nights = nightsBetween(arrival, departure);
  if (nights < 1) return { field: "departure", reason: "before" };
  if (nights < rules.nights.min || nights > rules.nights.max)
    return { field: "departure", reason: "length" };
  const closed = closedNight(arrival, departure, rules.closedDates);
  return closed ? { field: "departure", reason: "closed", date: closed } : null;
}

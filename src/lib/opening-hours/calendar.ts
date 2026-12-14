// Calendar facts in a location's own time zone: what day and time it is there,
// and which dates its country rests on. Pure, so client components and tests
// share it.
import { DAYS, type Day } from "./days";

const SHORT = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

/** A calendar date with its weekday. Months count from 1. */
export type CalendarDate = {
  year: number;
  month: number;
  day: number;
  weekday: Day;
};

/** The wall clock in a time zone at an instant: the date there and the
 * minutes past its midnight. Null for an instant the zone cannot show. */
export function wallClock(instant: Date, timeZone: string) {
  const parts = Object.fromEntries(
    new Intl.DateTimeFormat("en-GB", {
      timeZone,
      weekday: "short",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23",
    })
      .formatToParts(instant)
      .map((part) => [part.type, part.value]),
  );
  const index = SHORT.indexOf(parts.weekday);
  if (index < 0) return null;
  return {
    date: {
      year: Number(parts.year),
      month: Number(parts.month),
      day: Number(parts.day),
      weekday: DAYS[index],
    } satisfies CalendarDate,
    minute: Number(parts.hour) * 60 + Number(parts.minute),
  };
}

/** The date a number of days after another, with its weekday. */
export function addDays(date: CalendarDate, days: number): CalendarDate {
  const next = new Date(Date.UTC(date.year, date.month - 1, date.day + days));
  return {
    year: next.getUTCFullYear(),
    month: next.getUTCMonth() + 1,
    day: next.getUTCDate(),
    weekday: DAYS[(next.getUTCDay() + 6) % 7],
  };
}

const pad = (value: number) => String(value).padStart(2, "0");

/** "YYYY-MM-DD", as date inputs and messages carry it. */
export function isoDate(date: Pick<CalendarDate, "year" | "month" | "day">) {
  return `${date.year}-${pad(date.month)}-${pad(date.day)}`;
}

/** The calendar date an ISO "YYYY-MM-DD" names, or null. */
export function parseIsoDate(value: string): CalendarDate | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = match.slice(1).map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day)
    return null;
  return addDays({ year, month, day, weekday: "mo" }, 0);
}

/** Public holidays on a fixed date (MM-DD). */
const FIXED_HOLIDAYS: Record<string, string[]> = {
  IT: [
    "01-01",
    "01-06",
    "04-25",
    "05-01",
    "06-02",
    "08-15",
    "11-01",
    "12-08",
    "12-25",
    "12-26",
  ],
};
/** Countries whose Easter Monday is a public holiday. */
const EASTER_MONDAY = new Set(["IT"]);

/** Easter Sunday in the Gregorian calendar (anonymous Gregorian algorithm). */
export function easterSunday(year: number) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return { month, day };
}

/** Whether a country rests on this calendar date. Countries without a table
 * have no holidays here. */
export function isHoliday(
  country: string | undefined,
  year: number,
  month: number,
  day: number,
) {
  if (!country) return false;
  if (FIXED_HOLIDAYS[country]?.includes(`${pad(month)}-${pad(day)}`))
    return true;
  if (EASTER_MONDAY.has(country)) {
    const easter = easterSunday(year);
    const monday = new Date(Date.UTC(year, easter.month - 1, easter.day + 1));
    if (monday.getUTCMonth() + 1 === month && monday.getUTCDate() === day)
      return true;
  }
  return false;
}

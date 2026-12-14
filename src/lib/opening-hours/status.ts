// The "open now" status, worked out from a location's hours, its time zone and
// its country's public holidays. Pure, so client components and the tests
// share it.
import { addDays, isHoliday, wallClock } from "./calendar";
import { DAYS, dayName, fill, openingsOn, type OpeningEntry } from "./days";

export { easterSunday, isHoliday } from "./calendar";
export type Entry = OpeningEntry;
export type StatusLabels = {
  statusOpen: string;
  statusOpensLater: string;
  statusReopens: string;
  statusClosedToday: string;
  tomorrow: string;
};

/** The status at a given minute since the epoch; null when there is nothing
 * to say (a public holiday, or no opening in the next two weeks). */
export function statusAt(
  minute: number,
  entries: readonly OpeningEntry[],
  timeZone: string,
  locale: string,
  country: string | undefined,
  labels: StatusLabels,
) {
  const clock = wallClock(new Date(minute * 60000), timeZone);
  if (!clock) return null;
  const today = DAYS.indexOf(clock.date.weekday);
  // Whether the location's country rests a number of days from today.
  const restsOn = (ahead: number) => {
    const day = addDays(clock.date, ahead);
    return isHoliday(country, day.year, day.month, day.day);
  };
  if (restsOn(0)) return null;
  const now = clock.minute;
  const slots = (index: number) => openingsOn(entries, DAYS[index % 7]);
  // The next day the location opens, skipping public holidays.
  const nextDay = () => {
    for (let ahead = 1; ahead <= 14; ahead++) {
      if (restsOn(ahead)) continue;
      const first = slots(today + ahead)[0];
      if (first)
        return { ahead, index: (today + ahead) % 7, opens: first.entry.opens };
    }
    return null;
  };
  const name = (index: number) => dayName(DAYS[index], locale);
  const todays = slots(today);
  if (!todays.length) {
    const next = nextDay();
    return next
      ? {
          open: false,
          text: fill(labels.statusClosedToday, {
            day: name(next.index),
            time: next.opens,
          }),
        }
      : null;
  }
  const current = todays.find((slot) => now >= slot.opens && now < slot.closes);
  if (current)
    return {
      open: true,
      text: fill(labels.statusOpen, { time: current.entry.closes }),
    };
  const later = todays.find((slot) => now < slot.opens);
  if (later)
    return {
      open: false,
      text: fill(labels.statusOpensLater, { time: later.entry.opens }),
    };
  const next = nextDay();
  if (!next) return null;
  return {
    open: false,
    text: fill(labels.statusReopens, {
      day: next.ahead === 1 ? labels.tomorrow : name(next.index),
      time: next.opens,
    }),
  };
}

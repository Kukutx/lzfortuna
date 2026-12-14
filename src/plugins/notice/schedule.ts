// Which notices show on a day. Days are ISO dates ("YYYY-MM-DD") in the
// site's time zone, which compare correctly as text. Pure, so the server, the
// browser and the tests share it.
import { isoDate, wallClock } from "@/lib/opening-hours/calendar";
import type { NoticeOptions } from "./options.generated";

export type Notice = NoticeOptions["notices"][number];

/** The day it is in a time zone at an instant; the UTC day when the zone is
 * unknown to the browser. */
export function dayIn(instant: Date, timeZone: string) {
  try {
    const clock = wallClock(instant, timeZone);
    if (clock) return isoDate(clock.date);
  } catch {
    // An unknown zone: fall through to UTC.
  }
  return instant.toISOString().slice(0, 10);
}

/** Whether a notice shows on a day: from its first to its last day, both
 * included; an open end has no limit. */
export function showsOn(notice: Pick<Notice, "from" | "until">, day: string) {
  return (
    (!notice.from || notice.from <= day) &&
    (!notice.until || day <= notice.until)
  );
}

/** The notices that can still show on or after a day. Ended ones, and ones
 * whose last day comes before their first, are left out of the page. */
export function upcoming<T extends Pick<Notice, "from" | "until">>(
  notices: readonly T[],
  day: string,
) {
  return notices.filter(
    (notice) =>
      (!notice.until || day <= notice.until) &&
      (!notice.from || !notice.until || notice.from <= notice.until),
  );
}

/** A short key that changes with a notice's text or dates, so a notice a
 * visitor closed comes back once it is rewritten. FNV-1a, 32 bits. */
export function noticeKey(notice: Pick<Notice, "text" | "from" | "until">) {
  const source = [notice.text, notice.from ?? "", notice.until ?? ""].join(
    "\u0000",
  );
  let hash = 0x811c9dc5;
  for (let index = 0; index < source.length; index += 1) {
    hash ^= source.charCodeAt(index);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(36);
}

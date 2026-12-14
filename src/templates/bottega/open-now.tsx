"use client";

import { useMinute } from "@/hooks/use-minute";
import styles from "./bottega.module.css";
import {
  statusAt,
  type Entry,
  type StatusLabels,
} from "@/lib/opening-hours/status";

export type { StatusLabels } from "@/lib/opening-hours/status";

/** "Open now · closes at 13:00": worked out in the visitor's browser against
 * the shop's own time zone, and shown only once the page is interactive. */
export function OpenNow({
  entries,
  timeZone,
  locale,
  country,
  labels,
}: {
  entries: Entry[];
  timeZone: string;
  locale: string;
  country?: string;
  labels: StatusLabels;
}) {
  const minute = useMinute();
  const status =
    minute === null
      ? null
      : statusAt(minute, entries, timeZone, locale, country, labels);
  if (!status) return null;
  return (
    <p className={styles.status}>
      <span
        aria-hidden="true"
        className={status.open ? styles.statusOpen : styles.statusClosed}
      />
      {status.text}
    </p>
  );
}

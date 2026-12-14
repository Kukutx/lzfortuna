"use client";

import { useMinute } from "@/hooks/use-minute";
import {
  statusAt,
  type Entry,
  type StatusLabels,
} from "@/lib/opening-hours/status";
import styles from "./tavola.module.css";

/** "Open now · closes at 23:00": worked out in the visitor's browser against
 * the restaurant's own time zone, and shown only once the page is interactive. */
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
    <p className={styles.status} data-open={status.open ? "" : undefined}>
      <span aria-hidden="true" className={styles.statusDot} />
      {status.text}
    </p>
  );
}

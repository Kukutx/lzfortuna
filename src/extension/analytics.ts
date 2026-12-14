"use client";

// One way for any plugin or template to report a meaningful action, such as
// a sent booking request, to whichever analytics plugin is enabled. Without
// one, or before the visitor allows statistics, the event goes nowhere: it is
// never queued for later.

export const TRACK_EVENT = "fw:track";
export type TrackProps = Record<string, string | number | boolean>;
export type TrackDetail = { name: string; props?: TrackProps };

/** Reports an event by name, with a few non-personal properties. Never pass
 * what a visitor typed: names, emails, phone numbers or messages. */
export function trackEvent(name: string, props?: TrackProps) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(
    new CustomEvent<TrackDetail>(TRACK_EVENT, { detail: { name, props } }),
  );
}

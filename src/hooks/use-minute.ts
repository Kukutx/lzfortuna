"use client";

import { useSyncExternalStore } from "react";

// The clock as an external store: one snapshot per minute, refreshed on a
// timer and whenever the page becomes visible again. The server has no
// snapshot, so static HTML never carries a time that could be out of date.
const minuteNow = () => Math.floor(Date.now() / 60000);
const noMinute = () => null;

function subscribe(update: () => void) {
  const timer = window.setInterval(update, 30000);
  const onVisible = () => {
    if (document.visibilityState === "visible") update();
  };
  document.addEventListener("visibilitychange", onVisible);
  return () => {
    window.clearInterval(timer);
    document.removeEventListener("visibilitychange", onVisible);
  };
}

/** Minutes since the epoch in the browser; null on the server and during
 * hydration, so anything derived from it renders only once interactive. */
export function useMinute(): number | null {
  return useSyncExternalStore(subscribe, minuteNow, noMinute);
}

"use client";

import { useRef, useSyncExternalStore } from "react";
import { usePagePath } from "@/hooks/use-page-path";
import { useMinute } from "@/hooks/use-minute";
import { localizeHref } from "@/i18n/site";
import { external } from "@/lib/links";
import type { NoticeCopy } from "./copy";
import { dayIn, showsOn, type Notice } from "./schedule";
import styles from "./notice.module.css";

// Closed notices, by key, in the visitor's browser: a preference the visitor
// set, so a technical use of storage. Kept in memory too, so closing works
// where storage is unavailable.
const STORAGE = "fw-notice-closed";
const KEEP = 24;
const memory = new Set<string>();
const listeners = new Set<() => void>();

function stored() {
  try {
    return localStorage.getItem(STORAGE) ?? "";
  } catch {
    return "";
  }
}
function closedSnapshot() {
  return `${stored()} ${[...memory].join(" ")}`.trim();
}
const nothingClosed = () => "";
function subscribe(update: () => void) {
  listeners.add(update);
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE) update();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(update);
    window.removeEventListener("storage", onStorage);
  };
}
function close(key: string) {
  memory.add(key);
  const keys = new Set(stored().split(" ").filter(Boolean));
  keys.delete(key);
  keys.add(key);
  try {
    localStorage.setItem(STORAGE, [...keys].slice(-KEEP).join(" "));
  } catch {
    // Storage is full or blocked: the notice stays closed for this visit.
  }
  for (const update of listeners) update();
}

type Props = {
  notices: (Notice & { key: string })[];
  renderedOn: string;
  timeZone: string;
  homeOnly: boolean;
  dismissible: boolean;
  text: NoticeCopy;
};

/** The notices of the day, above the header. Until the page is interactive
 * it shows those of the day it was rendered on, as the HTML does. */
export function NoticeBar({
  notices,
  renderedOn,
  timeZone,
  homeOnly,
  dismissible,
  text,
}: Props) {
  const minute = useMinute();
  const closed = useSyncExternalStore(subscribe, closedSnapshot, nothingClosed);
  const { language, pathname } = usePagePath();
  const bar = useRef<HTMLElement>(null);
  const ready = minute !== null;
  const today = ready ? dayIn(new Date(minute * 60000), timeZone) : renderedOn;
  const hidden = new Set(closed.split(" "));
  const shown = notices.filter(
    (notice) => showsOn(notice, today) && !hidden.has(notice.key),
  );
  if ((homeOnly && pathname !== "/") || !shown.length) return null;

  const dismiss = (key: string) => {
    // Focus moves on to the next notice, or past the bar, rather than being
    // lost with the button.
    const buttons = [
      ...(bar.current?.querySelectorAll<HTMLButtonElement>("button") ?? []),
    ];
    const index = buttons.findIndex((button) => button.dataset.key === key);
    const next =
      buttons[index + 1] ??
      buttons[index - 1] ??
      bar.current?.nextElementSibling?.querySelector<HTMLElement>(
        "a[href], button:not([disabled])",
      );
    close(key);
    next?.focus();
  };

  return (
    <aside
      ref={bar}
      className={styles.bar}
      aria-label={text.label}
      data-plugin="notice"
    >
      <ul className={styles.list}>
        {shown.map((notice) => (
          <li
            key={notice.key}
            className={styles.notice}
            data-tone={notice.tone ?? "info"}
          >
            <div
              className={styles.inner}
              data-closable={dismissible ? "" : undefined}
            >
              <p className={styles.text}>
                {notice.text}
                {notice.link && (
                  <>
                    {" "}
                    <a
                      className={styles.link}
                      href={localizeHref(notice.link.href, language)}
                      {...external(notice.link.href)}
                    >
                      {notice.link.label}
                    </a>
                  </>
                )}
              </p>
              {dismissible && (
                <button
                  type="button"
                  className={styles.close}
                  data-key={notice.key}
                  data-ready={ready ? "" : undefined}
                  aria-label={text.close}
                  tabIndex={ready ? undefined : -1}
                  onClick={() => dismiss(notice.key)}
                >
                  <svg viewBox="0 0 16 16" aria-hidden="true" focusable="false">
                    <path d="M4 4l8 8M12 4l-8 8" />
                  </svg>
                </button>
              )}
            </div>
          </li>
        ))}
      </ul>
    </aside>
  );
}

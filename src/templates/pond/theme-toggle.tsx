"use client";

import { useSyncExternalStore } from "react";
import { THEME_KEY, applyTheme, type PondTheme } from "./theme";

const site = () => document.querySelector<HTMLElement>("[data-pond-site]");

function subscribe(change: () => void) {
  const element = site();
  if (!element) return () => {};
  const observer = new MutationObserver(change);
  observer.observe(element, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}
const snapshot = (): PondTheme => (site()?.getAttribute("data-theme") === "light" ? "light" : "dark");
const serverSnapshot = (): PondTheme => "dark";

/** The current theme; follows the switch wherever it is pressed, and the system's while the visitor has not picked one. */
export function usePondTheme() {
  return useSyncExternalStore(subscribe, snapshot, serverSnapshot);
}

function setTheme(next: PondTheme) {
  const element = site();
  if (element) applyTheme(element, next);
  try {
    localStorage.setItem(THEME_KEY, next);
  } catch {}
}

/** "light" while dark, "dark" while light: the switch names the theme it turns on. Both words are in the markup and
 *  CSS shows the right one, so the label is right before hydration too. Its name is an action ("switch to light
 *  theme", from the `theme` label) that contains the shown word, so it has no pressed state that would contradict it. */
export function ThemeToggle({
  light,
  dark,
  pattern,
  className,
  hiddenClass,
}: {
  light: string;
  dark: string;
  /** the accessible name around the shown word, "{theme}" standing for it */
  pattern: string;
  className: string;
  hiddenClass: string;
}) {
  const theme = usePondTheme();
  const at = pattern.indexOf("{theme}");
  const before = at < 0 ? "" : pattern.slice(0, at);
  const after = at < 0 ? "" : pattern.slice(at + "{theme}".length);
  return (
    <button type="button" className={className} onClick={() => setTheme(theme === "dark" ? "light" : "dark")}>
      {before && <span className={hiddenClass}>{before}</span>}
      <span data-show="dark">{light}</span>
      <span data-show="light">{dark}</span>
      {after && <span className={hiddenClass}>{after}</span>}
    </button>
  );
}

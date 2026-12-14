// The visitor's light/dark theme. The site element carries it as data-theme; React never renders that attribute,
// so the inline script below sets it while the page is parsed (no flash of the other theme) and the switch changes
// it later without a re-render of the shell. Until the visitor picks a theme with the switch, the page follows the
// system's (also when it changes while the page is open); a pick is remembered in this browser. The browser's own
// colour (theme-color) follows the page's paper.

export const THEME_KEY = "pond-theme";
export type PondTheme = "dark" | "light";

/** Puts a theme on the site element and the browser's colour. Self-contained: the inline script runs its source. */
export function applyTheme(site: Element, theme: PondTheme) {
  site.setAttribute("data-theme", theme);
  // A theme-color tag of its own, first in the head and for every colour scheme, so it wins over the per-scheme
  // tags React renders. Those stay untouched: React matches them by their attributes while it hydrates, and adds
  // another tag for one whose colour changed.
  let meta = document.head.querySelector<HTMLMetaElement>("meta[data-pond-theme-color]");
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "theme-color";
    meta.setAttribute("data-pond-theme-color", "");
    document.head.prepend(meta);
  }
  meta.content = getComputedStyle(site).getPropertyValue("--paper").trim();
}

/** The inline script's body (runs as its source, so it uses nothing from outside but its arguments). */
function restoreTheme(key: string, apply: typeof applyTheme) {
  const site = document.currentScript?.parentElement;
  if (!site) return;
  const system = window.matchMedia("(prefers-color-scheme: light)");
  const saved = () => {
    try {
      const theme = localStorage.getItem(key);
      return theme === "light" || theme === "dark" ? theme : null;
    } catch {
      return null;
    }
  };
  apply(site, saved() ?? (system.matches ? "light" : "dark"));
  system.addEventListener("change", () => {
    if (!saved()) apply(site, system.matches ? "light" : "dark");
  });
}

/** Runs while the page is parsed, inside the site element: the remembered or the system's theme before the first paint. */
export const restoreThemeScript = `(${restoreTheme.toString()})(${JSON.stringify(THEME_KEY)},${applyTheme.toString()})`;

import localFont from "next/font/local";

// Two families, self-hosted: Instrument Sans for text and Instrument Serif
// for the name and headings (both SIL Open Font License 1.1; files from
// Fontsource). Instrument Serif has one weight, upright and italic. Each
// family is split like Google Fonts serves it: the Latin file covers Italian
// and English, the Latin Extended file loads only for pages that use those
// letters (unicode-range). The halves are separate font families, listed
// extended first in the stylesheet (--sans, --serif), as Bottega explains in
// its fonts.ts. Font loader values must be literals, so the ranges are
// written out. The metric-matched fallbacks are written in host.css.

export const sans = localFont({
  src: "./fonts/instrument-sans-latin.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--atelier-sans",
  adjustFontFallback: false,
  fallback: ["Atelier Sans Fallback", "system-ui", "sans-serif"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const sansExtended = localFont({
  src: "./fonts/instrument-sans-latin-ext.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--atelier-sans-extended",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

export const serif = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-normal-latin.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic-latin.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  display: "swap",
  variable: "--atelier-serif",
  adjustFontFallback: false,
  fallback: ["Atelier Serif Fallback", "Georgia", "serif"],
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD",
    },
  ],
});

export const serifExtended = localFont({
  src: [
    {
      path: "./fonts/instrument-serif-normal-latin-ext.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "./fonts/instrument-serif-italic-latin-ext.woff2",
      weight: "400",
      style: "italic",
    },
  ],
  display: "swap",
  preload: false,
  adjustFontFallback: false,
  variable: "--atelier-serif-extended",
  declarations: [
    {
      prop: "unicode-range",
      value:
        "U+0100-02BA, U+02BD-02C5, U+02C7-02CC, U+02CE-02D7, U+02DD-02FF, U+0304, U+0308, U+0329, U+1D00-1DBF, U+1E00-1E9F, U+1EF2-1EFF, U+2020, U+20A0-20AB, U+20AD-20C0, U+2113, U+2C60-2C7F, U+A720-A7FF",
    },
  ],
});

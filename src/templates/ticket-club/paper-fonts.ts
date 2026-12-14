import localFont from "next/font/local";

// The paper's type (the personal edition's envelope and letter, and articles on the same paper), as in
// the original's edition: Caveat, Caveat Brush, Crimson Pro and Outfit (the stamps' lettering); its Inter
// is the line's own (fonts.ts), mapped to --font-sans in edition.module.css. None is preloaded: a preload
// hint is not scoped to the pages that use the face, so it would put 220 KB of paper type ahead of the
// line's own first screen; each loads when the paper is drawn and swaps in over its fallback.
export const script = localFont({ src: "./fonts/caveat.woff2", weight: "400 700", display: "swap", variable: "--font-script", preload: false });
export const hand = localFont({ src: "./fonts/caveat-brush.woff2", weight: "400", display: "swap", variable: "--font-hand", preload: false });
export const serif = localFont({
  src: "./fonts/crimson-pro.woff2", weight: "200 900", display: "swap", variable: "--font-serif", preload: false,
  adjustFontFallback: "Times New Roman",
});
export const stamp = localFont({ src: "./fonts/outfit.woff2", weight: "100 900", display: "swap", variable: "--font-stamp", preload: false });
export const paperFonts = [script, hand, serif, stamp].map((f) => f.variable).join(" ");

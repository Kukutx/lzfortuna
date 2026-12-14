import localFont from "next/font/local";

// The line's type, self-hosted as in the original: JetBrains Mono (labels, stubs), Barlow Condensed
// (titles) and Inter (lines of text). All swap in over a fallback sized to their metrics, so text paints at
// once. Only the two small faces of the first screen's tagline, stubs and title are preloaded; Inter (73 KB,
// the subtitle and the clipboard) loads with the page's CSS instead of competing with it.
export const mono = localFont({ src: "./fonts/jetbrains-mono-latin.woff2", weight: "100 800", display: "swap", variable: "--tc-mono" });
export const cond = localFont({ src: "./fonts/barlow-condensed.woff2", weight: "600", display: "swap", variable: "--tc-cond" });
export const inter = localFont({ src: "./fonts/inter.woff2", weight: "100 900", display: "swap", variable: "--tc-inter", preload: false });

// The prints: four photos laid on the page at the recording's places and tilts, a little wider than
// the column. A print straightens and lifts while hovered. Plain markup: the strip's scaling on narrow
// windows and the hover are CSS (see .photosBox), so it needs no script.

import type { CSSProperties } from "react";
import type { Pic } from "./images";
import s from "./stack.module.css";

/** the prints, measured from the recording: left/top offset in the 580 px column, tilt in degrees */
const PRINTS = [
  { x: -36, y: 19, r: -1 },
  { x: 124, y: -1, r: 3.5 },
  { x: 285, y: 15, r: -3 },
  { x: 438, y: 10, r: 2.5 },
];

export function Prints({ photos }: { photos: (Pic & { alt: string })[] }) {
  return (
    <div className={s.photosBox}>
      <div className={s.photos}>
        {photos.slice(0, PRINTS.length).map((p, i) => {
          const at = PRINTS[i];
          const place = { "--r": `${at.r}deg`, "--x": `${at.x}px`, "--y": `${at.y}px`, zIndex: i + 1 } as CSSProperties;
          return (
            <figure key={p.src} style={place}>
              <img src={p.src} srcSet={p.srcSet} sizes={p.sizes} alt={p.alt} loading="lazy" decoding="async" />
            </figure>
          );
        })}
      </div>
    </div>
  );
}

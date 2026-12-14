import type { CutProgress, CutResult } from "./engine.ts";
import type { Rect } from "./segment.ts";

/** Messages to the cut worker. */
export type CutRequest =
  | { type: "cut"; sheet: Blob }
  | { type: "crop"; id: number; rect: Rect };

/** Messages from the cut worker. */
export type CutResponse =
  | { type: "progress"; progress: CutProgress }
  | { type: "cut"; stickers: CutResult[] }
  | { type: "crop"; id: number; sticker: CutResult | null }
  | { type: "error"; code: CutErrorCode; message: string };

/** `decode`: the file is not an image the browser can read. `too-large`:
 * it is bigger than MAX_SHEET_PIXELS. */
export type CutErrorCode = "decode" | "too-large" | "process";

/** The largest sheet the cutter decodes: 40 megapixels are 160 MB of pixels
 * before the cutter's own per-pixel masks, about what a phone's tab can hold.
 * A few-kilobyte PNG can declare far more. */
export const MAX_SHEET_PIXELS = 40_000_000;

/** Files larger than this are refused before they are read. */
export const MAX_SHEET_BYTES = 25 * 1024 * 1024;

/** Thrown by a decoder when the image exceeds MAX_SHEET_PIXELS. */
export class SheetTooLarge extends Error {
  constructor(width: number, height: number) {
    super(`${width} x ${height} exceeds ${MAX_SHEET_PIXELS} pixels`);
    this.name = "SheetTooLarge";
  }
}

/** Throws SheetTooLarge when an image of this size may not be decoded. */
export function assertSheetSize(width: number, height: number) {
  if (width * height > MAX_SHEET_PIXELS) throw new SheetTooLarge(width, height);
}

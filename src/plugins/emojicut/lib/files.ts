/** Names Windows reserves for devices, with or without an extension. */
const reservedOnWindows = /^(?:con|prn|aux|nul|com\d|lpt\d)(?:\..*)?$/i;

/** A name that is safe as one file inside a ZIP or a download, on every
 * system: no path or reserved characters, no control or text-direction
 * characters (which can disguise an extension), no leading dots, no
 * trailing dots or spaces and no Windows device name. The AI may choose it. */
export function safeFileName(name: string): string {
  const cleaned = Array.from(name.replace(/[\\/:*?"<>|]/g, "_"))
    .filter((ch) => {
      const code = ch.charCodeAt(0);
      return (
        code >= 32 &&
        code !== 0x7f &&
        !(code >= 0x202a && code <= 0x202e) &&
        !(code >= 0x2066 && code <= 0x2069) &&
        code !== 0x200e &&
        code !== 0x200f
      );
    })
    .join("")
    .replace(/^\.+/, "")
    .slice(0, 80)
    .replace(/[.\s]+$/, "")
    .trim();
  if (!cleaned) return "sticker";
  return reservedOnWindows.test(cleaned) ? `_${cleaned}` : cleaned;
}

/** Safe, distinct file names in order: a repeated name gets _1, _2… */
export function uniqueFileNames(names: readonly string[], extension: string) {
  const used = new Set<string>();
  return names.map((name) => {
    const base = safeFileName(name);
    let candidate = base;
    for (let n = 1; used.has(candidate.toLowerCase()); n++)
      candidate = `${base}_${n}`;
    used.add(candidate.toLowerCase());
    return `${candidate}${extension}`;
  });
}

/** Starts a download of a blob the caller does not need to keep. */
export function saveBlob(blob: Blob, fileName: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  document.body.appendChild(link);
  link.click();
  link.remove();
  // Give the browser a moment to start the download before releasing it.
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

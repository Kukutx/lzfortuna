/**
 * Copies text to the clipboard and resolves whether it worked: false when the
 * browser refuses (no permission, no clipboard, an insecure page). Without the
 * async clipboard the text is copied through a selection, made inside
 * `within` (an open modal dialog makes the rest of the page inert), and focus
 * returns where it was.
 */
export async function copyText(
  text: string,
  within: HTMLElement = document.body,
): Promise<boolean> {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* Refused: try the selection below. */
  }
  const back =
    document.activeElement instanceof HTMLElement
      ? document.activeElement
      : null;
  const area = document.createElement("textarea");
  area.value = text;
  area.setAttribute("readonly", "");
  area.setAttribute("aria-hidden", "true");
  area.style.cssText = "position:fixed;left:-9999px;top:0;opacity:0";
  within.appendChild(area);
  try {
    area.select();
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    area.remove();
    back?.focus({ preventScroll: true });
  }
}

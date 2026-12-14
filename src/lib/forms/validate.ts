// Field checks the business forms share. Lenient where people differ (names,
// phone formats) and strict only where a reply would otherwise fail.

const EMAIL = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;
/** Digits with the usual separators, optionally +country; 6 to 15 digits. */
const PHONE = /^\+?[\d\s().\-/]{6,24}$/;

export function validEmail(value: string) {
  return EMAIL.test(value.trim());
}

export function validPhone(value: string) {
  const trimmed = value.trim();
  const digits = trimmed.replace(/\D/g, "").length;
  return PHONE.test(trimmed) && digits >= 6 && digits <= 15;
}

/** Text as it will be sent: trimmed, with runs of blank lines collapsed and
 * control characters other than line breaks removed. */
export function cleanText(value: string) {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** A single line: no line breaks, which could forge headers in a mail. */
export function cleanLine(value: string) {
  return cleanText(value).replace(/\s*\n\s*/g, " ");
}

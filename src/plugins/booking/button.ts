import { siteLanguage } from "@/lib/site-language";
import type { BookingOptions } from "./options.generated";

/** The floating button's word in each language. It lives apart from the
 * form's wording (copy.ts), which loads with the form when it first opens. */
export const BUTTON = { en: "Book", it: "Prenota", zh: "预约" } as const;

export const buttonLabel = (
  locale: string,
  overrides: BookingOptions["copy"] = {},
) => overrides.button ?? BUTTON[siteLanguage(locale)];

"use client";

import { usePathname } from "next/navigation";
import { splitPathname, type SiteLanguage } from "@/i18n/site";

/**
 * The page's language and its address without the language prefix. Use it
 * instead of `usePathname()` to ask which page this is: a prerendered page
 * sees its route (`/it/menu`) while the browser shows `/menu`, so comparing
 * the raw pathname with `/` or a link renders differently on the server and
 * in the browser, and misses every page in another language.
 */
export function usePagePath(): { language: SiteLanguage; pathname: string } {
  return splitPathname(usePathname() ?? "/");
}

"use client";

import { usePathname } from "next/navigation";
import { languageAlternates, splitPathname } from "@/i18n/site";
import styles from "./language-menu.module.css";

/**
 * Links to the current page in every other language, or to that language's
 * home page where it does not have the page. Plain links: another language
 * is another document, with its own `lang` and metadata.
 */
export default function LanguageMenu({ label }: { label: string }) {
  const { language, pathname } = splitPathname(usePathname() ?? "/");
  return (
    <nav className={styles.menu} aria-label={label}>
      <ul className={styles.list}>
        {languageAlternates(pathname, { fallbackToHome: true }).map(
          ({ language: target, href }) => (
            <li key={target.locale}>
              {target.locale === language.locale ? (
                <span
                  className={styles.current}
                  aria-current="page"
                  lang={target.locale}
                >
                  {target.label}
                </span>
              ) : (
                <a
                  className={styles.link}
                  href={href}
                  hrefLang={target.locale}
                  lang={target.locale}
                >
                  {target.label}
                </a>
              )}
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}

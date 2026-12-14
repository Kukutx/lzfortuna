"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { coreMessages } from "@/i18n/messages";
import { localizeHref, splitPathname } from "@/i18n/site";
import "./globals.css";
import "@/styles/theme.css";
import "@/styles/system-state.css";

// The root layout failed, so nothing from the server reaches this page: the
// language comes from the address, and the wording from the core dictionary.
export default function GlobalError({ retry }: { retry: () => void }) {
  const { language } = splitPathname(usePathname() ?? "/");
  const messages = coreMessages(language.locale);
  return (
    <html
      lang={language.locale}
      {...(language.dir === "rtl" ? { dir: language.dir } : {})}
    >
      <body>
        <title>{messages.errorPageTitle}</title>
        <main className="system-state-page">
          <section className="system-state-card" aria-labelledby="global-error-title">
            <span className="system-state-code" aria-hidden>
              !
            </span>
            <h1 id="global-error-title" className="system-state-title">
              {messages.errorTitle}
            </h1>
            <p className="system-state-copy">{messages.errorDescription}</p>
            <div className="system-state-actions">
              <button
                className="system-state-action"
                type="button"
                onClick={retry}
              >
                {messages.retry}
              </button>
              <Link
                className="system-state-action system-state-action-secondary"
                href={localizeHref("/", language)}
              >
                {messages.backHome}
              </Link>
            </div>
          </section>
        </main>
      </body>
    </html>
  );
}

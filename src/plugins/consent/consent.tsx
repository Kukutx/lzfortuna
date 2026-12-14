"use client";

import {
  lazy,
  Suspense,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import type { PluginProps } from "@/extension";
import {
  consentStarted,
  currentConsent,
  decideConsent,
  onConsentSettingsRequest,
  startConsent,
  subscribeConsent,
  type ConsentChoices,
} from "@/extension/consent";
import { useFloatingSurface } from "@/extension/floating-surfaces";
import { clearActionHash, useActionHash } from "@/hooks/use-action-hash";
import { bannerText, consentCopy } from "./copy";
import CookieIcon from "./icon";
import { optionDefaults, type ConsentOptions } from "./options.generated";
import styles from "./consent.module.css";

// The preferences load the first time they open; the banner and the reopen
// button are all that every page carries.
const Preferences = lazy(() => import("./preferences"));

const HASH = "cookies";
type Phase = "starting" | "ask" | "decided";

function external(href: string) {
  return /^https:\/\//.test(href)
    ? { target: "_blank", rel: "noopener noreferrer" }
    : {};
}

function Consent({ options, context }: PluginProps<ConsentOptions>) {
  const settings = { ...optionDefaults, ...options };
  const { version, maxAgeDays, categories, layout, position, reopen } =
    settings;
  const locale = context.locale;
  const text = consentCopy(locale, settings.copy);
  const [preferences, setPreferences] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const bannerRef = useFloatingSurface(20);
  const buttonRef = useFloatingSurface(1);
  const phase = useSyncExternalStore<Phase>(
    subscribeConsent,
    () =>
      consentStarted() ? (currentConsent() ? "decided" : "ask") : "starting",
    () => "starting",
  );

  // Read the stored choice once the page runs; the server has none, so the
  // static HTML never carries a banner a returning visitor would see flash.
  useEffect(
    () => startConsent({ version, maxAgeDays }).stop,
    [version, maxAgeDays],
  );

  useActionHash(HASH, () => setPreferences(true));
  useEffect(() => onConsentSettingsRequest(() => setPreferences(true)), []);

  const open = () => setPreferences(true);
  const close = () => {
    setPreferences(false);
    clearActionHash(HASH);
  };
  const decide = (choices: Partial<ConsentChoices>) => {
    decideConsent(choices);
    setAnnouncement(text.saved);
    close();
  };
  const all = (granted: boolean) =>
    Object.fromEntries(categories.map((name) => [name, granted]));

  if (phase === "starting") return null;
  return createPortal(
    <div
      className={styles.root}
      data-plugin="consent"
      data-layout={layout}
      data-position={position}
    >
      <p role="status" className={styles.status}>
        {announcement}
      </p>
      {phase === "ask" && !preferences && (
        <section
          ref={bannerRef}
          className={styles.banner}
          aria-labelledby="fw-consent-title"
          data-plugin="consent"
        >
          <button
            type="button"
            className={styles.dismiss}
            onClick={() => decide({})}
            aria-label={text.close}
            title={text.close}
          >
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <h2 id="fw-consent-title" className={styles.title}>
            {text.title}
          </h2>
          <p className={styles.text}>
            {bannerText(text, categories, locale)}{" "}
            {text.closeNote && <>{text.closeNote} </>}
            <a href={settings.policyUrl} {...external(settings.policyUrl)}>
              {text.policy}
            </a>
          </p>
          <div className={styles.actions}>
            <button
              type="button"
              className={styles.choice}
              onClick={() => decide({})}
            >
              {text.reject}
            </button>
            <button
              type="button"
              className={styles.choice}
              onClick={() => decide(all(true))}
            >
              {text.accept}
            </button>
            <button type="button" className={styles.more} onClick={open}>
              {text.customize}
            </button>
          </div>
        </section>
      )}
      {phase === "decided" && reopen === "button" && !preferences && (
        <button
          ref={buttonRef}
          type="button"
          className={styles.reopen}
          data-plugin="consent"
          onClick={open}
          aria-label={text.reopen}
          title={text.reopen}
        >
          <CookieIcon />
        </button>
      )}
      {preferences && (
        <Suspense fallback={null}>
          <Preferences
            categories={categories}
            text={text}
            policyUrl={settings.policyUrl}
            initial={currentConsent()?.choices}
            onDecide={decide}
            onClose={close}
          />
        </Suspense>
      )}
    </div>,
    document.body,
  );
}

export default Consent;

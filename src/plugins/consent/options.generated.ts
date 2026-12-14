// Generated from manifest.json by scripts/plugin-contracts.mjs. Do not edit.

export interface ConsentOptions {
  /**
   * The cookie policy: a page of this site, such as /privacy, or an HTTPS address. The banner and the preferences link to it.
   */
  policyUrl: string;
  /**
   * The policy's version. Change it when the categories or the services behind them change, and every visitor is asked again.
   */
  version?: string;
  /**
   * Days a choice lasts before the banner asks again. The Garante allows asking again after six months (180 days).
   */
  maxAgeDays?: number;
  /**
   * The optional categories this site uses, in the order the preferences list them. Technical cookies are always on and need no entry.
   *
   * @minItems 1
   */
  categories?: [
    "analytics" | "media" | "marketing",
    ...("analytics" | "media" | "marketing")[],
  ];
  /**
   * card: a compact panel in a bottom corner. bar: a strip across the bottom of the window.
   */
  layout?: "card" | "bar";
  /**
   * The bottom corner the card and the reopen button sit in.
   */
  position?: "left" | "right";
  /**
   * button: a small cookie button stays on every page to review the choice. none: link to #cookies yourself, for example from the footer.
   */
  reopen?: "button" | "none";
  /**
   * Replaces any of the built-in Italian, English or Chinese wording. {categories} in text is filled with the category names.
   */
  copy?: {
    title?: string;
    text?: string;
    closeNote?: string;
    accept?: string;
    reject?: string;
    customize?: string;
    save?: string;
    close?: string;
    policy?: string;
    preferencesTitle?: string;
    preferencesIntro?: string;
    necessaryTitle?: string;
    necessaryText?: string;
    analyticsTitle?: string;
    analyticsText?: string;
    mediaTitle?: string;
    mediaText?: string;
    marketingTitle?: string;
    marketingText?: string;
    alwaysOn?: string;
    reopen?: string;
    saved?: string;
  };
}

export const optionDefaults = {
  version: "1",
  maxAgeDays: 180,
  categories: ["analytics", "media"],
  layout: "card",
  position: "left",
  reopen: "button",
} satisfies Partial<ConsentOptions>;

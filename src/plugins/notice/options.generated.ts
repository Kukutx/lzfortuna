// Generated from manifest.json by scripts/plugin-contracts.mjs. Do not edit.

export interface NoticeOptions {
  /**
   * The notices, in the order they show when several fall on the same day.
   *
   * @minItems 1
   */
  notices: [
    {
      /**
       * One or two short sentences, such as “Closed for the holidays from 10 to 24 August; we reopen on the 25th.”
       */
      text: string;
      /**
       * The first day it shows (YYYY-MM-DD) in the site's time zone; from now when absent.
       */
      from?: string;
      /**
       * The last day it shows (YYYY-MM-DD); until it is removed when absent.
       */
      until?: string;
      /**
       * info: quiet, in the page's colours. important: in the accent colour, for closures and changes to opening hours.
       */
      tone?: "info" | "important";
      /**
       * A link after the text, such as to the booking form or the event's page.
       */
      link?: {
        href: string;
        label: string;
      };
    },
    ...{
      /**
       * One or two short sentences, such as “Closed for the holidays from 10 to 24 August; we reopen on the 25th.”
       */
      text: string;
      /**
       * The first day it shows (YYYY-MM-DD) in the site's time zone; from now when absent.
       */
      from?: string;
      /**
       * The last day it shows (YYYY-MM-DD); until it is removed when absent.
       */
      until?: string;
      /**
       * info: quiet, in the page's colours. important: in the accent colour, for closures and changes to opening hours.
       */
      tone?: "info" | "important";
      /**
       * A link after the text, such as to the booking form or the event's page.
       */
      link?: {
        href: string;
        label: string;
      };
    }[],
  ];
  /**
   * all: on every page. home: only on the home page.
   */
  pages?: "all" | "home";
  /**
   * Visitors can close a notice; it stays closed in their browser until its text or dates change.
   */
  dismissible?: boolean;
  /**
   * Replaces any of the built-in Italian, English or Chinese wording.
   */
  copy?: {
    label?: string;
    close?: string;
  };
}

export const optionDefaults = {
  pages: "all",
  dismissible: true,
} satisfies Partial<NoticeOptions>;

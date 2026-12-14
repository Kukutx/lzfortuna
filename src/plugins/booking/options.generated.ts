// Generated from manifest.json by scripts/plugin-contracts.mjs. Do not edit.

/**
 * How messages arrive. formspree, web3forms and webhook post to that service's HTTPS endpoint; whatsapp and email open the visitor's app with the message written, to the site's own WhatsApp number or email unless to names another.
 */
export type Send = {
  via: "formspree" | "web3forms" | "webhook" | "whatsapp" | "email";
  /**
   * The service's address, such as https://formspree.io/f/abcdwxyz or https://api.web3forms.com/submit. Only its origin may receive data (connect-src).
   */
  endpoint?: string;
  /**
   * Web3Forms' access key, which is public by design.
   */
  accessKey?: string;
  /**
   * For whatsapp or email: another number (+39…) or address than the site's own.
   */
  to?: string;
};

export interface BookingOptions {
  /**
   * table asks how many people and when; appointment asks which service and when; stay asks for arrival and departure days, how many guests and, with rooms, which room.
   */
  kind?: "table" | "appointment" | "stay";
  /**
   * The form's heading; a localised “Book a table”, “Book an appointment” or “Request a stay” by default.
   */
  title?: string;
  /**
   * A sentence under the heading, such as how you confirm.
   */
  intro?: string;
  /**
   * The id of the store location that takes bookings. Without it, visitors choose among the locations with opening hours.
   */
  location?: string;
  /**
   * Bookable hours when they differ from the opening hours, such as kitchen times; same shape as openingHours.
   *
   * @maxItems 28
   */
  hours?: {
    /**
     * @minItems 1
     */
    days: [
      "mo" | "tu" | "we" | "th" | "fr" | "sa" | "su",
      ...("mo" | "tu" | "we" | "th" | "fr" | "sa" | "su")[],
    ];
    opens: string;
    closes: string;
  }[];
  /**
   * Minutes between the times offered.
   */
  interval?: number;
  /**
   * Minutes a table is held, or an appointment lasts when its service names none: the last time offered ends by closing.
   */
  duration?: number;
  /**
   * Minutes of notice needed before a booked time.
   */
  notice?: number;
  /**
   * How many days ahead, today included, can be booked (for a stay: the last possible arrival day).
   */
  horizon?: number;
  /**
   * Dates with no bookings, such as holidays or private events (YYYY-MM-DD). For a stay, nights the place takes no guests.
   *
   * @maxItems 120
   */
  closedDates?: string[];
  /**
   * Offer no bookings on the country's public holidays.
   */
  closedOnHolidays?: boolean;
  /**
   * For tables and stays: the party sizes offered online. Larger groups are asked to call.
   */
  party?: {
    min?: number;
    max?: number;
  };
  /**
   * For appointments: what can be booked, with how long it takes.
   *
   * @maxItems 24
   */
  services?: {
    id: string;
    name: string;
    duration?: number;
    /**
     * Shown with the name, such as a price.
     */
    detail?: string;
  }[];
  /**
   * For stays: the rooms or units a guest may ask for. Without them the form asks only for dates and guests.
   *
   * @maxItems 40
   */
  rooms?: {
    id: string;
    name: string;
    /**
     * Shown beside the name, such as “2 guests · garden view”.
     */
    detail?: string;
    /**
     * The most guests the room takes; fewer are offered when it is chosen.
     */
    guests?: number;
  }[];
  /**
   * For stays: the shortest and longest stay that can be asked for online.
   */
  nights?: {
    min?: number;
    max?: number;
  };
  send?: Send;
  /**
   * Whether the form asks for an email address; a phone number is always asked.
   */
  email?: "hidden" | "optional" | "required";
  /**
   * Offer a field for requests such as allergies, a high chair, an extra bed or the arrival time.
   */
  notes?: boolean;
  /**
   * floating: a Book button stays at the bottom of every page. none: link to #book yourself (store templates do).
   */
  button?: "none" | "floating";
  /**
   * Your privacy policy, linked from the notice under the form.
   */
  privacyUrl?: string;
  /**
   * Ask visitors to tick that they have read the privacy policy.
   */
  privacyCheckbox?: boolean;
  /**
   * Replaces any of the built-in Italian, English or Chinese wording.
   */
  copy?: {
    title?: string;
    button?: string;
    location?: string;
    party?: string;
    partyMore?: string;
    service?: string;
    date?: string;
    time?: string;
    noTimes?: string;
    noDays?: string;
    name?: string;
    phone?: string;
    email?: string;
    notes?: string;
    notesHint?: string;
    submit?: string;
    subject?: string;
    people?: string;
    sent?: string;
    confirmNote?: string;
    moreDays?: string;
    arrival?: string;
    departure?: string;
    guests?: string;
    guestsMore?: string;
    room?: string;
    anyRoom?: string;
    nights?: string;
    oneNight?: string;
    stayLength?: string;
    arrivalOutside?: string;
    departureBefore?: string;
    closedOn?: string;
  };
}

export const optionDefaults = {
  kind: "table",
  interval: 30,
  duration: 90,
  notice: 120,
  horizon: 30,
  closedDates: [],
  closedOnHolidays: false,
  party: { min: 1, max: 8 },
  nights: { min: 1, max: 14 },
  send: { via: "whatsapp" },
  email: "optional",
  notes: true,
  button: "none",
  privacyCheckbox: false,
} satisfies Partial<BookingOptions>;

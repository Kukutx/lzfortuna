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

export interface ContactFormOptions {
  /**
   * The form's heading; a localised “Write to us” by default.
   */
  title?: string;
  /**
   * A sentence under the heading, such as how soon you answer.
   */
  intro?: string;
  send?: Send;
  /**
   * Whether the form asks for a phone number.
   */
  phone?: "hidden" | "optional" | "required";
  /**
   * Whether an email address is required. With optional, a phone number or an email is required.
   */
  email?: "optional" | "required";
  /**
   * Subjects to choose from, such as Preventivo or Informazioni; the choice heads the message.
   *
   * @maxItems 8
   */
  topics?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string];
  /**
   * When the store has more than one location, ask which one the message is for.
   */
  askLocation?: boolean;
  /**
   * Longest message, in characters.
   */
  maxLength?: number;
  /**
   * Your privacy policy, linked from the notice under the form.
   */
  privacyUrl?: string;
  /**
   * Ask visitors to tick that they have read the privacy policy. Answering a request needs no consent under the GDPR (art. 6.1.b); the notice is enough unless your policy says otherwise.
   */
  privacyCheckbox?: boolean;
  /**
   * Replaces any of the built-in Italian, English or Chinese wording.
   */
  copy?: {
    title?: string;
    name?: string;
    email?: string;
    phone?: string;
    topic?: string;
    location?: string;
    message?: string;
    messageHint?: string;
    submit?: string;
    subject?: string;
    contactNeeded?: string;
  };
}

export const optionDefaults = {
  send: { via: "email" },
  phone: "optional",
  email: "required",
  askLocation: true,
  maxLength: 2000,
  privacyCheckbox: false,
} satisfies Partial<ContactFormOptions>;

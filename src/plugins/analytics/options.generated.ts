// Generated from manifest.json by scripts/plugin-contracts.mjs. Do not edit.

export type AnalyticsOptions = {
  /**
   * Who collects the statistics. All four work without cookies here.
   */
  provider: "plausible" | "umami" | "goatcounter" | "matomo";
  /**
   * The collector's address: https://plausible.io, https://cloud.umami.is, https://yourcode.goatcounter.com, or your own self-hosted instance. Only its origin is allowed to receive data (connect-src).
   */
  host: string;
  /**
   * Which site to count: the domain registered with Plausible (example.com), the Umami website id, or the Matomo site id. GoatCounter does not need it.
   */
  site?: string;
  /**
   * With a consent manager enabled: ask waits for the visitor to allow statistics; exempt counts without asking, for a setup you have confirmed needs no consent (aggregate, cookieless, no sharing). Without a manager, counting starts at once.
   */
  consent?: "ask" | "exempt";
  /**
   * Count nothing for visitors whose browser sends Do Not Track or Global Privacy Control.
   */
  respectDoNotTrack?: boolean;
  /**
   * Count presses on phone, email and WhatsApp links as a Contact event with the method.
   */
  contactClicks?: boolean;
  /**
   * Count presses on links to other sites.
   */
  outboundLinks?: boolean;
  /**
   * Paths not to count, with everything below them, such as /tools.
   *
   * @maxItems 20
   */
  exclude?:
    | []
    | [string]
    | [string, string]
    | [string, string, string]
    | [string, string, string, string]
    | [string, string, string, string, string]
    | [string, string, string, string, string, string]
    | [string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string]
    | [string, string, string, string, string, string, string, string, string]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ]
    | [
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
        string,
      ];
};

export const optionDefaults = {
  consent: "ask",
  respectDoNotTrack: true,
  contactClicks: true,
  outboundLinks: false,
  exclude: [],
} satisfies Partial<AnalyticsOptions>;

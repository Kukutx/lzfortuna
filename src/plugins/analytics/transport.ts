// How each provider receives a page view or an event, as plain request
// descriptions. No provider script runs on the site: these are the providers'
// documented collection endpoints, called from FolioWeave's own code, so the
// only network permission needed is connect-src to the configured host.
// Pure, so the tests check every provider's request without a browser.

export type Provider = "plausible" | "umami" | "goatcounter" | "matomo";

export type Hit = {
  /** "pageview", or an event name. */
  name: string;
  /** The page's full address, already cleaned of private parameters. */
  url: string;
  referrer: string;
  title: string;
  language: string;
  screen: string;
  props?: Record<string, string | number | boolean>;
};

export type Collector = { provider: Provider; host: string; site?: string };

export type HitRequest =
  | {
      transport: "beacon";
      url: string;
      body?: string;
      /** Content type of a beacon body; text/plain keeps it a simple request. */
      type?: string;
    }
  | {
      transport: "fetch";
      url: string;
      body: string;
      headers: Record<string, string>;
    };

/** Query parameters that say where a visit came from, kept when cleaning. */
const CAMPAIGN = /^(?:utm_[a-z]+|ref|source)$/;

/** The address without its fragment and without query parameters other than
 * campaign tags, which could otherwise carry what a visitor typed. */
export function cleanUrl(href: string) {
  const url = new URL(href);
  url.hash = "";
  for (const key of [...url.searchParams.keys()])
    if (!CAMPAIGN.test(key)) url.searchParams.delete(key);
  return url.toString();
}

/** Referrers from this same site add nothing; other ones lose their path
 * details beyond the origin and path. */
export function cleanReferrer(referrer: string, origin: string) {
  if (!referrer) return "";
  try {
    const url = new URL(referrer);
    if (url.origin === origin) return "";
    return `${url.origin}${url.pathname}`;
  } catch {
    return "";
  }
}

const base = (host: string) => host.replace(/\/+$/, "");

export function hitRequest(collector: Collector, hit: Hit): HitRequest {
  const host = base(collector.host);
  const page = new URL(hit.url);
  const isView = hit.name === "pageview";
  switch (collector.provider) {
    case "plausible":
      return {
        transport: "beacon",
        url: `${host}/api/event`,
        type: "text/plain",
        body: JSON.stringify({
          name: hit.name,
          url: hit.url,
          domain: collector.site,
          referrer: hit.referrer || null,
          ...(hit.props ? { props: hit.props } : {}),
        }),
      };
    case "umami":
      return {
        transport: "fetch",
        url: `${host}/api/send`,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "event",
          payload: {
            website: collector.site,
            hostname: page.hostname,
            url: `${page.pathname}${page.search}`,
            referrer: hit.referrer,
            title: hit.title,
            language: hit.language,
            screen: hit.screen,
            ...(isView ? {} : { name: hit.name }),
            ...(hit.props ? { data: hit.props } : {}),
          },
        }),
      };
    case "goatcounter": {
      const query = new URLSearchParams(
        isView
          ? {
              p: `${page.pathname}${page.search}`,
              t: hit.title,
              r: hit.referrer,
              s: hit.screen,
            }
          : { p: hit.name, t: hit.name, e: "true" },
      );
      query.set("rnd", Math.random().toString(36).slice(2, 10));
      return { transport: "beacon", url: `${host}/count?${query}` };
    }
    case "matomo": {
      const query = new URLSearchParams({
        idsite: collector.site ?? "",
        rec: "1",
        apiv: "1",
        url: hit.url,
        urlref: hit.referrer,
        res: hit.screen,
        lang: hit.language,
        send_image: "0",
        rand: Math.random().toString(36).slice(2, 10),
        ...(isView
          ? { action_name: hit.title }
          : {
              e_c: "FolioWeave",
              e_a: hit.name,
              ...(hit.props
                ? {
                    e_n: Object.entries(hit.props)
                      .map(([key, value]) => `${key}=${value}`)
                      .join(", "),
                  }
                : {}),
            }),
      });
      return { transport: "beacon", url: `${host}/matomo.php?${query}` };
    }
  }
}

/** Contact links worth counting: they are how a small business gets a call. */
export function contactKind(href: string) {
  if (href.startsWith("tel:")) return "Phone";
  if (href.startsWith("mailto:")) return "Email";
  try {
    const url = new URL(href);
    if (
      url.hostname === "wa.me" ||
      url.hostname === "api.whatsapp.com" ||
      url.hostname === "web.whatsapp.com"
    )
      return "WhatsApp";
  } catch {
    // Not an absolute address.
  }
  return null;
}

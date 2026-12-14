"use client";

import { usePathname } from "next/navigation";
import { useEffect, useEffectEvent, useRef } from "react";
import type { PluginProps } from "@/extension";
import { TRACK_EVENT, type TrackDetail } from "@/extension/analytics";
import { useConsent } from "@/extension/consent";
import {
  cleanReferrer,
  cleanUrl,
  contactKind,
  hitRequest,
  type Hit,
} from "./transport";
import { optionDefaults, type AnalyticsOptions } from "./options.generated";

/** Hosts a site is developed or tested on; their visits are not counted. */
const LOCAL = /^(?:localhost|127(?:\.\d+){3}|\[::1\]|.+\.local)$/;

function send(collector: Parameters<typeof hitRequest>[0], hit: Hit) {
  const request = hitRequest(collector, hit);
  try {
    if (request.transport === "beacon") {
      const body =
        request.body === undefined
          ? undefined
          : new Blob([request.body], { type: request.type ?? "text/plain" });
      if (navigator.sendBeacon?.(request.url, body)) return;
      void fetch(request.url, {
        method: "POST",
        body: request.body,
        keepalive: true,
        mode: "no-cors",
        credentials: "omit",
      }).catch(() => {});
      return;
    }
    void fetch(request.url, {
      method: "POST",
      body: request.body,
      headers: request.headers,
      keepalive: true,
      credentials: "omit",
    }).catch(() => {});
  } catch {
    // Statistics never break the page.
  }
}

/** Counts page views and a few meaningful actions with a privacy-friendly
 * provider. It renders nothing, stores nothing in the browser, drops query
 * parameters other than campaign tags, honours Do Not Track and Global
 * Privacy Control, and waits for the visitor's consent when a consent
 * manager is enabled. */
function Analytics({ options, context }: PluginProps<AnalyticsOptions>) {
  const settings = { ...optionDefaults, ...options };
  const managed = context.capabilities?.consent ?? false;
  const answer = useConsent("analytics", managed);
  const allowed =
    answer === "granted" ||
    answer === "unmanaged" ||
    (managed && settings.consent === "exempt");
  const pathname = usePathname();
  const counted = useRef<string | null>(null);

  const permitted = useEffectEvent(() => {
    if (!allowed) return false;
    if (LOCAL.test(window.location.hostname)) return false;
    // Automated browsers (tests, crawlers driving one) are not visitors.
    if (navigator.webdriver) return false;
    if (settings.respectDoNotTrack) {
      const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
      if (nav.doNotTrack === "1" || nav.globalPrivacyControl) return false;
    }
    const path = window.location.pathname;
    return !settings.exclude.some(
      (prefix) => path === prefix || path.startsWith(`${prefix}/`),
    );
  });

  const hit = useEffectEvent((name: string, props?: Hit["props"]): Hit => ({
    name,
    url: cleanUrl(window.location.href),
    referrer: cleanReferrer(document.referrer, window.location.origin),
    title: document.title,
    language: navigator.language,
    screen: `${window.screen.width}x${window.screen.height}`,
    props,
  }));
  const collector = {
    provider: settings.provider,
    host: settings.host,
    site: settings.site,
  };
  const report = useEffectEvent((name: string, props?: Hit["props"]) => {
    if (permitted()) send(collector, hit(name, props));
  });

  // One page view per address; client navigation counts each new page.
  useEffect(() => {
    if (!allowed) return;
    const key = `${pathname}${window.location.search}`;
    if (counted.current === key) return;
    counted.current = key;
    report("pageview");
  }, [allowed, pathname]);

  // Events other plugins report, such as a sent booking request.
  useEffect(() => {
    if (!allowed) return;
    const onTrack = (event: Event) => {
      const detail = (event as CustomEvent<TrackDetail>).detail;
      if (detail?.name) report(detail.name, detail.props);
    };
    window.addEventListener(TRACK_EVENT, onTrack);
    return () => window.removeEventListener(TRACK_EVENT, onTrack);
  }, [allowed]);

  // Calls, emails, WhatsApp chats and links to other sites.
  useEffect(() => {
    if (!allowed || (!settings.contactClicks && !settings.outboundLinks))
      return;
    const onClick = (event: MouseEvent) => {
      const link =
        event.target instanceof Element
          ? event.target.closest<HTMLAnchorElement>("a[href]")
          : null;
      if (!link) return;
      const href = link.href;
      const kind = contactKind(href);
      if (kind) {
        if (settings.contactClicks) report("Contact", { method: kind });
        return;
      }
      if (!settings.outboundLinks) return;
      try {
        const url = new URL(href);
        if (/^https?:$/.test(url.protocol) && url.origin !== location.origin)
          report("Outbound Link: Click", {
            url: `${url.origin}${url.pathname}`,
          });
      } catch {
        // Not an address.
      }
    };
    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, [allowed, settings.contactClicks, settings.outboundLinks]);

  return null;
}

export default Analytics;

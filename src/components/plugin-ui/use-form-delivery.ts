"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/extension/analytics";
import type { PluginSite } from "@/core/contracts";
import {
  composeMessage,
  deliver,
  looksAutomated,
  mailtoUrl,
  whatsappUrl,
  type SendOptions,
  type Submission,
} from "@/lib/forms/delivery";

export type DeliveryState =
  | { phase: "idle" }
  | { phase: "sending" }
  | { phase: "sent" }
  | { phase: "handoff"; via: "whatsapp" | "email"; url: string }
  | {
      phase: "failed";
      reason: "rejected" | "network" | "timeout" | "unavailable";
      message?: string;
    };

/** The life of one form submission: a trap for bots, the hand-off to
 * WhatsApp or email in the same tap (so no pop-up blocker stops it), or a
 * post to the form service with a timeout and no automatic retry. */
export function useFormDelivery({
  send,
  site,
  eventName,
}: {
  send: SendOptions;
  site?: PluginSite;
  /** The analytics event a successful submission reports. */
  eventName: string;
}) {
  const [state, setState] = useState<DeliveryState>({ phase: "idle" });
  const openedAt = useRef(0);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => {
    openedAt.current = Date.now();
    return () => pending.current?.abort();
  }, []);

  const handoffTo =
    send.via === "whatsapp"
      ? (send.to ?? site?.contact.whatsapp)
      : send.via === "email"
        ? (send.to ?? site?.contact.email)
        : undefined;
  /** Whether the form can send at all with the site's facts. */
  const available =
    send.via === "whatsapp" || send.via === "email"
      ? Boolean(handoffTo)
      : Boolean(send.endpoint);

  function submit(submission: Submission, trap: string) {
    if (state.phase === "sending") return;
    if (looksAutomated(trap, openedAt.current)) {
      setState({ phase: "sent" });
      return;
    }
    if (!available) {
      setState({ phase: "failed", reason: "unavailable" });
      return;
    }
    if ((send.via === "whatsapp" || send.via === "email") && handoffTo) {
      const text = composeMessage(submission);
      const url =
        send.via === "whatsapp"
          ? whatsappUrl(handoffTo, text)
          : mailtoUrl(handoffTo, submission.subject, text);
      if (send.via === "whatsapp")
        window.open(url, "_blank", "noopener,noreferrer");
      else window.location.href = url;
      trackEvent(eventName, { via: send.via });
      setState({ phase: "handoff", via: send.via, url });
      return;
    }
    const controller = new AbortController();
    pending.current = controller;
    setState({ phase: "sending" });
    void deliver(send, submission, {}, { signal: controller.signal }).then(
      (result) => {
        if (controller.signal.aborted) return;
        pending.current = null;
        if (result.ok) {
          trackEvent(eventName, { via: send.via });
          setState({ phase: "sent" });
        } else
          setState({
            phase: "failed",
            reason: result.reason,
            message: result.message,
          });
      },
    );
  }

  return {
    state,
    available,
    submit,
    reset: () => {
      openedAt.current = Date.now();
      setState({ phase: "idle" });
    },
  };
}

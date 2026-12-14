// Where a visitor's form goes and how. A static site has no server of its
// own, so a form either posts to a form service the owner signed up for
// (Formspree, Web3Forms, or any HTTPS webhook such as a Cloudflare Worker),
// or hands the visitor a message already written for WhatsApp or email. The
// options are public: a form service's endpoint and Web3Forms' access key are
// designed to be. Pure functions plus one fetch, so tests cover every path.

export type SendVia =
  "formspree" | "web3forms" | "webhook" | "whatsapp" | "email";

export type SendOptions = {
  via: SendVia;
  /** The service's HTTPS address (formspree, web3forms, webhook). */
  endpoint?: string;
  /** Web3Forms' public access key. */
  accessKey?: string;
  /** A WhatsApp number (+39…) or an email address; the site's own otherwise. */
  to?: string;
};

/** One answered field, labelled as the business reads it. */
export type FormField = { name: string; label: string; value: string };

export type Submission = {
  /** Which form, such as "contact" or "booking". */
  form: string;
  /** The subject line: what the business sees first. */
  subject: string;
  fields: FormField[];
  /** The visitor's email, when given: services set it as reply-to. */
  replyTo?: string;
  /** The page the form was sent from. */
  page: string;
  /** The site's locale, so a webhook can answer in the right language. */
  locale: string;
};

export type DeliveryResult =
  | { ok: true; handoff?: string }
  | { ok: false; reason: "rejected" | "network" | "timeout"; message?: string };

const SERVICE: readonly SendVia[] = ["formspree", "web3forms", "webhook"];
export const isService = (via: SendVia) => SERVICE.includes(via);

/** The fields as plain text lines, for WhatsApp, email and webhooks. */
export function composeMessage(submission: Submission) {
  const lines = submission.fields
    .filter((field) => field.value.trim())
    .map((field) =>
      field.value.includes("\n")
        ? `${field.label}:\n${field.value.trim()}`
        : `${field.label}: ${field.value.trim()}`,
    );
  return `${submission.subject}\n\n${lines.join("\n")}`;
}

/** A wa.me link with the message written; the number in international form. */
export function whatsappUrl(number: string, text: string) {
  return `https://wa.me/${number.replace(/[^\d]/g, "")}?text=${encodeURIComponent(text)}`;
}

/** A mailto: link with subject and body. */
export function mailtoUrl(address: string, subject: string, body: string) {
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

/** The request a form service receives, or null for a hand-off. */
export function serviceRequest(send: SendOptions, submission: Submission) {
  if (!isService(send.via) || !send.endpoint) return null;
  const named = Object.fromEntries(
    submission.fields.map((field) => [field.label, field.value]),
  );
  const headers = {
    "Content-Type": "application/json",
    Accept: "application/json",
  };
  switch (send.via) {
    case "formspree":
      return {
        url: send.endpoint,
        headers,
        body: {
          ...named,
          _subject: submission.subject,
          ...(submission.replyTo ? { _replyto: submission.replyTo } : {}),
          _page: submission.page,
        },
      };
    case "web3forms":
      return {
        url: send.endpoint,
        headers,
        body: {
          access_key: send.accessKey,
          subject: submission.subject,
          from_name: submission.fields[0]?.value || submission.form,
          ...(submission.replyTo ? { replyto: submission.replyTo } : {}),
          ...named,
          page: submission.page,
        },
      };
    default:
      return {
        url: send.endpoint,
        headers,
        body: {
          form: submission.form,
          subject: submission.subject,
          locale: submission.locale,
          page: submission.page,
          replyTo: submission.replyTo ?? null,
          fields: submission.fields,
          text: composeMessage(submission),
        },
      };
  }
}

/** What the service said went wrong, when it says so in a known shape. */
async function serviceMessage(response: Response) {
  try {
    const data = await response.json();
    if (typeof data?.message === "string") return data.message;
    if (Array.isArray(data?.errors))
      return data.errors
        .map((error: { message?: unknown }) => error?.message)
        .filter((message: unknown) => typeof message === "string")
        .join(" ");
  } catch {
    // Not JSON.
  }
  return undefined;
}

/** Sends a submission: posts to the service, or returns the WhatsApp or
 * email link to open. Never retries: a timeout may still have arrived. */
export async function deliver(
  send: SendOptions,
  submission: Submission,
  fallbackTo: { whatsapp?: string; email?: string },
  { timeout = 15000, signal }: { timeout?: number; signal?: AbortSignal } = {},
): Promise<DeliveryResult> {
  if (send.via === "whatsapp" || send.via === "email") {
    const to =
      send.to ??
      (send.via === "whatsapp" ? fallbackTo.whatsapp : fallbackTo.email);
    if (!to) return { ok: false, reason: "rejected" };
    const text = composeMessage(submission);
    return {
      ok: true,
      handoff:
        send.via === "whatsapp"
          ? whatsappUrl(to, text)
          : mailtoUrl(to, submission.subject, text),
    };
  }
  const request = serviceRequest(send, submission);
  if (!request) return { ok: false, reason: "rejected" };
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort("timeout"), timeout);
  const abort = () => controller.abort("cancelled");
  signal?.addEventListener("abort", abort, { once: true });
  try {
    const response = await fetch(request.url, {
      method: "POST",
      headers: request.headers,
      body: JSON.stringify(request.body),
      signal: controller.signal,
      credentials: "omit",
      referrerPolicy: "strict-origin-when-cross-origin",
    });
    if (response.ok) {
      // Web3Forms answers 200 with success: false for some refusals.
      if (send.via === "web3forms") {
        const data = await response
          .clone()
          .json()
          .catch(() => null);
        if (data && data.success === false)
          return {
            ok: false,
            reason: "rejected",
            message: await serviceMessage(response),
          };
      }
      return { ok: true };
    }
    return {
      ok: false,
      reason: response.status >= 500 ? "network" : "rejected",
      message: await serviceMessage(response),
    };
  } catch {
    return {
      ok: false,
      reason: controller.signal.reason === "timeout" ? "timeout" : "network",
    };
  } finally {
    clearTimeout(timer);
    signal?.removeEventListener("abort", abort);
  }
}

/** Whether a submission is too quick or fills the trap field: likely a bot.
 * A bot is shown success and nothing is sent. */
export function looksAutomated(
  trap: string,
  openedAt: number,
  now = Date.now(),
  minimumMs = 2500,
) {
  return trap.trim() !== "" || now - openedAt < minimumMs;
}

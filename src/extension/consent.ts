"use client";

import { useSyncExternalStore } from "react";

// A visitor's consent, shared by every plugin. One plugin manages it (its
// manifest declares `provides: ["consent"]`): it shows the banner, records the
// choice and opens the preferences. Every other plugin only reads it, and
// reads it only when PluginContext.capabilities.consent says a manager is
// enabled; without one there is no banner and each plugin keeps its own
// fallback, such as loading a map only when the visitor presses Load.
//
// The record lives in this browser's localStorage, which is a technical
// storage under the ePrivacy rules: it holds the choice itself and nothing
// that identifies the visitor.

export const CONSENT_CATEGORIES = ["analytics", "media", "marketing"] as const;
export type ConsentCategory = (typeof CONSENT_CATEGORIES)[number];
export type ConsentChoices = Record<ConsentCategory, boolean>;
export type ConsentRecord = {
  /** The policy version the visitor answered; a new version asks again. */
  version: string;
  /** When the visitor decided, in milliseconds since the epoch. */
  decided: number;
  /** When the choice lapses and the banner asks again. */
  expires: number;
  choices: ConsentChoices;
};
/** What a plugin learns about one category. `undecided` also covers the
 * moment before the manager has read the stored choice. */
export type ConsentAnswer = "granted" | "denied" | "undecided" | "unmanaged";

export const CONSENT_STORAGE_KEY = "fw-consent";
const DAY = 24 * 60 * 60 * 1000;

/** The consent policy a manager enforces: its version and how long a choice
 * lasts. */
export type ConsentPolicy = { version: string; maxAgeDays: number };
let policy: ConsentPolicy | undefined;
let record: ConsentRecord | null = null;
const listeners = new Set<() => void>();
const requests = new Set<(category?: ConsentCategory) => void>();

function emit() {
  for (const listener of listeners) listener();
}

/** A stored record that is well formed, of this policy and not lapsed. */
export function validRecord(
  value: unknown,
  current: ConsentPolicy,
  now = Date.now(),
): ConsentRecord | null {
  if (!value || typeof value !== "object") return null;
  const candidate = value as Partial<ConsentRecord>;
  const choices = candidate.choices as Partial<ConsentChoices> | undefined;
  if (
    candidate.version !== current.version ||
    typeof candidate.decided !== "number" ||
    typeof candidate.expires !== "number" ||
    candidate.decided > now + DAY ||
    candidate.expires <= now ||
    // A record cannot outlive the policy's own maximum age.
    candidate.expires - candidate.decided > current.maxAgeDays * DAY + DAY ||
    !choices ||
    typeof choices !== "object" ||
    CONSENT_CATEGORIES.some((name) => typeof choices[name] !== "boolean")
  )
    return null;
  return {
    version: candidate.version,
    decided: candidate.decided,
    expires: candidate.expires,
    choices: Object.fromEntries(
      CONSENT_CATEGORIES.map((name) => [name, choices[name] === true]),
    ) as ConsentChoices,
  };
}

function readStored(current: ConsentPolicy) {
  try {
    const raw = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    return raw ? validRecord(JSON.parse(raw), current) : null;
  } catch {
    return null;
  }
}

function onStorage(event: StorageEvent) {
  if (event.key !== CONSENT_STORAGE_KEY || !policy) return;
  record = readStored(policy);
  emit();
}

/** The manager starts the store with its policy and learns the stored choice,
 * or null when the visitor has to be asked. The returned function stops it. */
export function startConsent(current: ConsentPolicy) {
  policy = current;
  record = readStored(current);
  window.addEventListener("storage", onStorage);
  emit();
  return {
    record,
    stop() {
      window.removeEventListener("storage", onStorage);
      policy = undefined;
      record = null;
      emit();
    },
  };
}

/** Records the visitor's choice; categories left out are refused. */
export function decideConsent(choices: Partial<ConsentChoices>) {
  if (!policy) return null;
  const now = Date.now();
  record = {
    version: policy.version,
    decided: now,
    expires: now + policy.maxAgeDays * DAY,
    choices: Object.fromEntries(
      CONSENT_CATEGORIES.map((name) => [name, choices[name] === true]),
    ) as ConsentChoices,
  };
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(record));
  } catch {
    // Storage refused (private mode, quota): the choice holds for this visit.
  }
  emit();
  return record;
}

/** Grants one category on the visitor's explicit request, such as "always
 * load maps", keeping the other answers. */
export function grantConsent(category: ConsentCategory) {
  return decideConsent({ ...record?.choices, [category]: true });
}

/** Whether a manager has started the store and read the stored choice. */
export function consentStarted() {
  return policy !== undefined;
}

/** The stored record, or null while undecided or without a manager. */
export function currentConsent() {
  return record;
}

export function subscribeConsent(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** The answer for one category, given whether a manager is enabled. */
export function consentAnswer(
  category: ConsentCategory,
  managed: boolean,
): ConsentAnswer {
  if (!managed) return "unmanaged";
  if (!policy || !record) return "undecided";
  return record.choices[category] ? "granted" : "denied";
}

/** React to one category of consent. The server and the first client render
 * answer `undecided`, so nothing consent-bound is in the static HTML. */
export function useConsent(
  category: ConsentCategory,
  managed: boolean,
): ConsentAnswer {
  return useSyncExternalStore(
    subscribeConsent,
    () => consentAnswer(category, managed),
    () => (managed ? "undecided" : "unmanaged"),
  );
}

/** Asks the manager to open the preferences, optionally at one category. */
export function requestConsentSettings(category?: ConsentCategory) {
  for (const handler of requests) handler(category);
  return requests.size > 0;
}

/** The manager listens for requests to open its preferences. */
export function onConsentSettingsRequest(
  handler: (category?: ConsentCategory) => void,
) {
  requests.add(handler);
  return () => {
    requests.delete(handler);
  };
}

// The shared consent store: what a manager records and what other plugins
// read. Runs against an in-memory localStorage.
import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";

const root = path.resolve(import.meta.dirname, "..");
const bundled = await esbuild.build({
  absWorkingDir: root,
  entryPoints: [path.join(root, "src/extension/consent.ts")],
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  logLevel: "silent",
  // The store itself needs no React; its hook is exercised in the browser.
  plugins: [
    {
      name: "react-stub",
      setup(build) {
        build.onResolve({ filter: /^react$/ }, () => ({
          path: "react",
          namespace: "stub",
        }));
        build.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
          contents: "export const useSyncExternalStore = () => undefined;",
        }));
      },
    },
  ],
});

const storage = new Map();
const listeners = new Map();
globalThis.window = {
  localStorage: {
    getItem: (key) => storage.get(key) ?? null,
    setItem: (key, value) => storage.set(key, String(value)),
    removeItem: (key) => storage.delete(key),
  },
  addEventListener: (type, listener) => listeners.set(type, listener),
  removeEventListener: (type) => listeners.delete(type),
};
const consent = await import(
  `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString("base64")}`
);
const policy = { version: "2026-12", maxAgeDays: 180 };
const DAY = 86400000;

test("without a manager every answer is unmanaged", () => {
  assert.equal(consent.consentAnswer("analytics", false), "unmanaged");
  assert.equal(consent.consentAnswer("analytics", true), "undecided");
});

test("a decision is recorded with the policy version and lapses after its age", () => {
  storage.clear();
  const started = consent.startConsent(policy);
  assert.equal(started.record, null);
  let notified = 0;
  const unsubscribe = consent.subscribeConsent(() => notified++);
  const record = consent.decideConsent({ analytics: true });
  assert.equal(notified, 1);
  assert.deepEqual(record.choices, {
    analytics: true,
    media: false,
    marketing: false,
  });
  assert.equal(record.version, "2026-12");
  assert.equal(record.expires - record.decided, 180 * DAY);
  assert.deepEqual(
    JSON.parse(storage.get(consent.CONSENT_STORAGE_KEY)),
    record,
  );
  assert.equal(consent.consentAnswer("analytics", true), "granted");
  assert.equal(consent.consentAnswer("media", true), "denied");
  consent.grantConsent("media");
  assert.equal(consent.consentAnswer("media", true), "granted");
  assert.equal(consent.consentAnswer("analytics", true), "granted");
  unsubscribe();
  started.stop();
  assert.equal(consent.consentAnswer("analytics", true), "undecided");
});

test("a stored choice of another policy version, lapsed or malformed asks again", () => {
  const now = Date.now();
  const good = {
    version: "2026-12",
    decided: now - DAY,
    expires: now + 100 * DAY,
    choices: { analytics: false, media: true, marketing: false },
  };
  assert.deepEqual(consent.validRecord(good, policy, now), good);
  for (const bad of [
    { ...good, version: "2026-01" },
    { ...good, expires: now - 1 },
    { ...good, expires: good.decided + 400 * DAY },
    { ...good, decided: now + 10 * DAY },
    { ...good, choices: { analytics: "yes", media: true, marketing: false } },
    { ...good, choices: { analytics: true } },
    null,
    "granted",
  ])
    assert.equal(
      consent.validRecord(bad, policy, now),
      null,
      JSON.stringify(bad),
    );
  storage.set(
    consent.CONSENT_STORAGE_KEY,
    JSON.stringify({ ...good, version: "old" }),
  );
  const started = consent.startConsent(policy);
  assert.equal(started.record, null);
  storage.set(consent.CONSENT_STORAGE_KEY, "{not json");
  assert.equal(consent.startConsent(policy).record, null);
  started.stop();
});

test("another tab's decision reaches this one", () => {
  storage.clear();
  const started = consent.startConsent(policy);
  const now = Date.now();
  storage.set(
    consent.CONSENT_STORAGE_KEY,
    JSON.stringify({
      version: "2026-12",
      decided: now,
      expires: now + DAY,
      choices: { analytics: true, media: false, marketing: false },
    }),
  );
  listeners.get("storage")({ key: consent.CONSENT_STORAGE_KEY });
  assert.equal(consent.consentAnswer("analytics", true), "granted");
  started.stop();
});

test("requests to open the preferences reach the manager only while it listens", () => {
  const seen = [];
  assert.equal(consent.requestConsentSettings(), false);
  const stop = consent.onConsentSettingsRequest((category) =>
    seen.push(category),
  );
  assert.equal(consent.requestConsentSettings("media"), true);
  stop();
  assert.equal(consent.requestConsentSettings(), false);
  assert.deepEqual(seen, ["media"]);
});

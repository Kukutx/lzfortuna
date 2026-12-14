// The analytics plugin's requests: one documented collection endpoint per
// provider, cleaned addresses, and the options that keep it honest.
import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";
import {
  loadCatalog,
  resolveExtensions,
  extensionSources,
} from "../src/core/extensions.mjs";
import fs from "node:fs/promises";
import { DEMO_PROFILE } from "../src/core/profile-files.mjs";

const root = path.resolve(import.meta.dirname, "..");
const bundled = await esbuild.build({
  absWorkingDir: root,
  entryPoints: [path.join(root, "src/plugins/analytics/transport.ts")],
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  logLevel: "silent",
});
const transport = await import(
  `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString("base64")}`
);
const demo = JSON.parse(
  await fs.readFile(path.join(root, DEMO_PROFILE), "utf8"),
);
const view = {
  name: "pageview",
  url: "https://example.com/menu?utm_source=flyer",
  referrer: "https://www.google.com/",
  title: "Menu",
  language: "it-IT",
  screen: "390x844",
};

test("addresses keep campaign tags and lose everything a visitor could type", () => {
  assert.equal(
    transport.cleanUrl(
      "https://example.com/book?email=a%40b.it&utm_campaign=winter&name=Ada#form",
    ),
    "https://example.com/book?utm_campaign=winter",
  );
  assert.equal(
    transport.cleanReferrer("https://example.com/other", "https://example.com"),
    "",
  );
  assert.equal(
    transport.cleanReferrer(
      "https://news.example.org/a/b?id=7#x",
      "https://example.com",
    ),
    "https://news.example.org/a/b",
  );
  assert.equal(transport.cleanReferrer("not a url", "https://example.com"), "");
});

test("Plausible receives a simple text/plain beacon at /api/event", () => {
  const request = transport.hitRequest(
    { provider: "plausible", host: "https://plausible.io/", site: "example.com" },
    view,
  );
  assert.equal(request.transport, "beacon");
  assert.equal(request.url, "https://plausible.io/api/event");
  assert.equal(request.type, "text/plain");
  assert.deepEqual(JSON.parse(request.body), {
    name: "pageview",
    url: view.url,
    domain: "example.com",
    referrer: "https://www.google.com/",
  });
  const event = transport.hitRequest(
    { provider: "plausible", host: "https://stats.example.com", site: "example.com" },
    { ...view, name: "Booking request", referrer: "", props: { party: 4 } },
  );
  assert.deepEqual(JSON.parse(event.body).props, { party: 4 });
  assert.equal(JSON.parse(event.body).referrer, null);
});

test("Umami receives its event payload at /api/send", () => {
  const request = transport.hitRequest(
    { provider: "umami", host: "https://cloud.umami.is", site: "a1b2" },
    view,
  );
  assert.equal(request.transport, "fetch");
  assert.equal(request.url, "https://cloud.umami.is/api/send");
  const body = JSON.parse(request.body);
  assert.equal(body.type, "event");
  assert.deepEqual(body.payload, {
    website: "a1b2",
    hostname: "example.com",
    url: "/menu?utm_source=flyer",
    referrer: "https://www.google.com/",
    title: "Menu",
    language: "it-IT",
    screen: "390x844",
  });
  const event = JSON.parse(
    transport.hitRequest(
      { provider: "umami", host: "https://cloud.umami.is", site: "a1b2" },
      { ...view, name: "Contact", props: { method: "Phone" } },
    ).body,
  );
  assert.equal(event.payload.name, "Contact");
  assert.deepEqual(event.payload.data, { method: "Phone" });
});

test("GoatCounter and Matomo count through their query-string endpoints", () => {
  const goat = new URL(
    transport.hitRequest(
      { provider: "goatcounter", host: "https://shop.goatcounter.com" },
      view,
    ).url,
  );
  assert.equal(goat.pathname, "/count");
  assert.equal(goat.searchParams.get("p"), "/menu?utm_source=flyer");
  assert.equal(goat.searchParams.get("s"), "390x844");
  const goatEvent = new URL(
    transport.hitRequest(
      { provider: "goatcounter", host: "https://shop.goatcounter.com" },
      { ...view, name: "Contact" },
    ).url,
  );
  assert.equal(goatEvent.searchParams.get("e"), "true");
  assert.equal(goatEvent.searchParams.get("p"), "Contact");

  const matomo = new URL(
    transport.hitRequest(
      { provider: "matomo", host: "https://stats.example.com/matomo", site: "3" },
      view,
    ).url,
  );
  assert.equal(matomo.pathname, "/matomo/matomo.php");
  assert.equal(matomo.searchParams.get("idsite"), "3");
  assert.equal(matomo.searchParams.get("rec"), "1");
  assert.equal(matomo.searchParams.get("action_name"), "Menu");
  const matomoEvent = new URL(
    transport.hitRequest(
      { provider: "matomo", host: "https://stats.example.com", site: "3" },
      { ...view, name: "Contact", props: { method: "WhatsApp" } },
    ).url,
  );
  assert.equal(matomoEvent.searchParams.get("e_a"), "Contact");
  assert.equal(matomoEvent.searchParams.get("e_n"), "method=WhatsApp");
  assert.equal(matomoEvent.searchParams.get("action_name"), null);
});

test("contact links are recognised by how they reach the business", () => {
  assert.equal(transport.contactKind("tel:+390612345678"), "Phone");
  assert.equal(transport.contactKind("mailto:ciao@example.com"), "Email");
  assert.equal(transport.contactKind("https://wa.me/390612345678?text=Ciao"), "WhatsApp");
  assert.equal(transport.contactKind("https://example.com/"), null);
});

test("options name a provider and its host; only that origin may receive data", () => {
  const catalog = loadCatalog(root);
  const profile = (options) => ({
    ...demo,
    plugins: { analytics: { enabled: true, options } },
  });
  assert.deepEqual(
    extensionSources(
      profile({ provider: "plausible", host: "https://plausible.io", site: "example.com" }),
      catalog,
    ),
    { "connect-src": ["https://plausible.io"] },
  );
  for (const options of [
    { provider: "plausible", host: "https://plausible.io" },
    { provider: "umami", host: "http://stats.example.com", site: "x" },
    { provider: "matomo", host: "https://u:p@stats.example.com", site: "1" },
    { provider: "goatcounter" },
    { provider: "gtag", host: "https://www.google-analytics.com" },
    { provider: "goatcounter", host: "https://x.goatcounter.com", exclude: ["tools"] },
  ])
    assert.throws(
      () => resolveExtensions(profile(options), catalog),
      /analytics options are not valid/,
      JSON.stringify(options),
    );
  assert.doesNotThrow(() =>
    resolveExtensions(
      profile({ provider: "goatcounter", host: "https://x.goatcounter.com" }),
      catalog,
    ),
  );
});

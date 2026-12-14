// The business forms' delivery and checks: each service's request, the
// WhatsApp and email hand-offs, bot traps, timeouts that never retry, and
// the options both form plugins accept.
import assert from "node:assert/strict";
import fs from "node:fs/promises";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";
import {
  extensionSources,
  loadCatalog,
  resolveExtensions,
} from "../src/core/extensions.mjs";
import { DEMO_PROFILE } from "../src/core/profile-files.mjs";

const root = path.resolve(import.meta.dirname, "..");
async function load(file) {
  const bundled = await esbuild.build({
    absWorkingDir: root,
    entryPoints: [path.join(root, file)],
    bundle: true,
    write: false,
    format: "esm",
    platform: "node",
    logLevel: "silent",
  });
  return import(
    `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString("base64")}`
  );
}
const delivery = await load("src/lib/forms/delivery.ts");
const validate = await load("src/lib/forms/validate.ts");
const demo = JSON.parse(
  await fs.readFile(path.join(root, DEMO_PROFILE), "utf8"),
);

const submission = {
  form: "booking",
  subject: "Richiesta di prenotazione · 4 persone",
  fields: [
    { name: "name", label: "Nome", value: "Mario Rossi" },
    { name: "phone", label: "Telefono", value: "+39 333 123 4567" },
    { name: "email", label: "Email", value: "" },
    { name: "notes", label: "Richieste", value: "Seggiolone\nTavolo fuori" },
  ],
  replyTo: "mario@example.it",
  page: "https://example.com/#book",
  locale: "it-IT",
};

test("a message reads as the business will see it, without empty fields", () => {
  assert.equal(
    delivery.composeMessage(submission),
    "Richiesta di prenotazione · 4 persone\n\nNome: Mario Rossi\nTelefono: +39 333 123 4567\nRichieste:\nSeggiolone\nTavolo fuori",
  );
  const wa = new URL(delivery.whatsappUrl("+39 333 000 0000", "Ciao & grazie"));
  assert.equal(wa.origin + wa.pathname, "https://wa.me/393330000000");
  assert.equal(wa.searchParams.get("text"), "Ciao & grazie");
  assert.equal(
    delivery.mailtoUrl("a@b.it", "Ciao?", "Riga 1\nRiga 2"),
    "mailto:a@b.it?subject=Ciao%3F&body=Riga%201%0ARiga%202",
  );
});

test("each form service receives its own documented shape", () => {
  const formspree = delivery.serviceRequest(
    { via: "formspree", endpoint: "https://formspree.io/f/abc" },
    submission,
  );
  assert.equal(formspree.url, "https://formspree.io/f/abc");
  assert.equal(formspree.headers.Accept, "application/json");
  assert.equal(formspree.body._subject, submission.subject);
  assert.equal(formspree.body._replyto, "mario@example.it");
  assert.equal(formspree.body.Nome, "Mario Rossi");

  const web3 = delivery.serviceRequest(
    {
      via: "web3forms",
      endpoint: "https://api.web3forms.com/submit",
      accessKey: "00000000-aaaa",
    },
    submission,
  );
  assert.equal(web3.body.access_key, "00000000-aaaa");
  assert.equal(web3.body.from_name, "Mario Rossi");
  assert.equal(web3.body.replyto, "mario@example.it");

  const hook = delivery.serviceRequest(
    { via: "webhook", endpoint: "https://hooks.example.com/forms" },
    submission,
  );
  assert.equal(hook.body.form, "booking");
  assert.equal(hook.body.locale, "it-IT");
  assert.deepEqual(hook.body.fields, submission.fields);
  assert.match(hook.body.text, /Mario Rossi/);

  assert.equal(delivery.serviceRequest({ via: "whatsapp" }, submission), null);
  assert.equal(delivery.serviceRequest({ via: "formspree" }, submission), null);
});

test("delivery reports success, refusals, outages and timeouts, and never retries", async (t) => {
  const calls = [];
  const original = globalThis.fetch;
  t.after(() => {
    globalThis.fetch = original;
  });
  const respond = (response) => {
    globalThis.fetch = async (url, init) => {
      calls.push({ url, init });
      if (response === "hang")
        return new Promise((_, reject) =>
          init.signal.addEventListener("abort", () =>
            reject(new DOMException("aborted", "AbortError")),
          ),
        );
      if (response instanceof Error) throw response;
      return response;
    };
  };
  const send = { via: "formspree", endpoint: "https://formspree.io/f/abc" };
  respond(new Response('{"ok":true}', { status: 200 }));
  assert.deepEqual(await delivery.deliver(send, submission, {}), { ok: true });
  assert.equal(calls.at(-1).init.credentials, "omit");

  respond(
    new Response('{"errors":[{"message":"Email non valida"}]}', {
      status: 422,
    }),
  );
  assert.deepEqual(await delivery.deliver(send, submission, {}), {
    ok: false,
    reason: "rejected",
    message: "Email non valida",
  });

  respond(new Response("down", { status: 503 }));
  assert.equal(
    (await delivery.deliver(send, submission, {})).reason,
    "network",
  );

  respond(new TypeError("Failed to fetch"));
  assert.equal(
    (await delivery.deliver(send, submission, {})).reason,
    "network",
  );

  respond(
    new Response('{"success":false,"message":"Invalid access key"}', {
      status: 200,
    }),
  );
  assert.deepEqual(
    await delivery.deliver(
      {
        via: "web3forms",
        endpoint: "https://api.web3forms.com/submit",
        accessKey: "x",
      },
      submission,
      {},
    ),
    { ok: false, reason: "rejected", message: "Invalid access key" },
  );

  respond("hang");
  const before = calls.length;
  assert.equal(
    (await delivery.deliver(send, submission, {}, { timeout: 30 })).reason,
    "timeout",
  );
  assert.equal(calls.length, before + 1, "one request, no retry");
});

test("hand-offs use the site's own number or address unless another is named", async () => {
  const site = { whatsapp: "+390000000000", email: "ciao@example.it" };
  const wa = await delivery.deliver({ via: "whatsapp" }, submission, site);
  assert.match(wa.handoff, /^https:\/\/wa\.me\/390000000000\?text=/);
  const other = await delivery.deliver(
    { via: "whatsapp", to: "+391111111111" },
    submission,
    site,
  );
  assert.match(other.handoff, /wa\.me\/391111111111/);
  const mail = await delivery.deliver({ via: "email" }, submission, site);
  assert.match(mail.handoff, /^mailto:ciao@example\.it\?subject=/);
  assert.deepEqual(await delivery.deliver({ via: "email" }, submission, {}), {
    ok: false,
    reason: "rejected",
  });
});

test("bots fill the trap or answer faster than people", () => {
  const opened = 1_000_000;
  assert.equal(delivery.looksAutomated("", opened, opened + 8000), false);
  assert.equal(
    delivery.looksAutomated("http://spam", opened, opened + 8000),
    true,
  );
  assert.equal(delivery.looksAutomated("", opened, opened + 900), true);
});

test("fields accept what people type and drop what could forge a message", () => {
  for (const ok of ["ada@example.com", "a.b+c@sub.example.co.uk"])
    assert.equal(validate.validEmail(ok), true, ok);
  for (const bad of ["ada@", "ada@example", "a da@example.com", "@example.com"])
    assert.equal(validate.validEmail(bad), false, bad);
  for (const ok of ["+39 333 123 4567", "06 1234 5678", "(415) 555-0100"])
    assert.equal(validate.validPhone(ok), true, ok);
  for (const bad of ["12345", "call me", "+39 333 123 4567 8901 2345"])
    assert.equal(validate.validPhone(bad), false, bad);
  assert.equal(validate.cleanLine("Mario\r\nBcc: x@y.z"), "Mario Bcc: x@y.z");
  assert.equal(validate.cleanText("a\u0000b\n\n\n\nc  "), "ab\n\nc");
});

test("form plugins validate where messages go and allow only that origin", () => {
  const catalog = loadCatalog(root);
  const profile = (id, options) => ({
    ...demo,
    plugins: { [id]: { enabled: true, options } },
  });
  for (const id of ["contact-form", "booking"]) {
    assert.deepEqual(
      extensionSources(
        profile(id, {
          send: { via: "formspree", endpoint: "https://formspree.io/f/abc" },
        }),
        catalog,
      ),
      { "connect-src": ["https://formspree.io"] },
      id,
    );
    assert.deepEqual(
      extensionSources(profile(id, { send: { via: "whatsapp" } }), catalog),
      {},
    );
    for (const send of [
      { via: "formspree" },
      { via: "web3forms", endpoint: "https://api.web3forms.com/submit" },
      { via: "webhook", endpoint: "http://hooks.example.com" },
      { via: "whatsapp", to: "333 123" },
      { via: "fax" },
    ])
      assert.throws(
        () => resolveExtensions(profile(id, { send }), catalog),
        /options are not valid/,
        `${id} ${JSON.stringify(send)}`,
      );
  }
  // Both plugins describe delivery with one schema.
  const [contact, booking] = ["contact-form", "booking"].map(
    (id) => catalog.plugins.find((plugin) => plugin.id === id).optionsSchema,
  );
  assert.deepEqual(contact.$defs.send, booking.$defs.send);
  assert.deepEqual(contact.$defs.localOrHttps, booking.$defs.localOrHttps);
});

const stay = await load("src/plugins/booking/stay.ts");
const bookingCopy = await load("src/plugins/booking/copy.ts");

test("a stay may arrive from the notice's day to the horizon, in the site's time zone", () => {
  // 23:30 UTC on 31 December is already 1 January in Rome.
  const now = new Date("2026-12-31T23:30:00Z");
  assert.deepEqual(
    stay.arrivalRange({ notice: 0, horizon: 3 }, "Europe/Rome", now),
    { first: "2027-01-01", last: "2027-01-03" },
  );
  // A day of notice moves the first arrival on; it cannot pass the horizon.
  assert.deepEqual(
    stay.arrivalRange({ notice: 24 * 60, horizon: 3 }, "Europe/Rome", now),
    { first: "2027-01-02", last: "2027-01-03" },
  );
  assert.equal(
    stay.arrivalRange({ notice: 5 * 24 * 60, horizon: 3 }, "Europe/Rome", now),
    null,
  );
});

test("a stay's nights, departure days and closed nights", () => {
  const nights = { min: 2, max: 5 };
  assert.deepEqual(stay.departureRange("2027-02-27", nights), {
    first: "2027-03-01",
    last: "2027-03-04",
  });
  assert.equal(stay.nightsBetween("2027-02-27", "2027-03-01"), 2);
  assert.equal(stay.nightsBetween("2027-03-28", "2027-03-29"), 1);
  assert.equal(stay.nightsBetween("", "2027-03-29"), 0);
  const rules = { notice: 0, horizon: 90, nights, closedDates: ["2027-03-02"] };
  const arrivals = { first: "2027-02-01", last: "2027-04-30" };
  const check = (arrival, departure) =>
    stay.checkStay(arrival, departure, rules, arrivals);
  assert.equal(check("2027-03-03", "2027-03-06"), null);
  // The closed date is a night of this stay, but not of one leaving that day.
  assert.deepEqual(check("2027-03-01", "2027-03-04"), {
    field: "departure",
    reason: "closed",
    date: "2027-03-02",
  });
  assert.equal(check("2027-02-28", "2027-03-02"), null);
  assert.equal(check("", "2027-03-06").reason, "missing");
  assert.equal(check("2027-05-01", "2027-05-03").reason, "outside");
  assert.equal(check("2027-03-03", "").reason, "missing");
  assert.equal(check("2027-03-03", "2027-03-03").reason, "before");
  assert.equal(check("2027-03-03", "2027-03-04").reason, "length");
  assert.equal(check("2027-03-03", "2027-03-09").reason, "length");
});

test("stay wording in three languages, and the options a stay takes", () => {
  for (const locale of ["it-IT", "en-GB", "zh-CN"]) {
    const text = bookingCopy.bookingCopy(locale, "stay");
    for (const key of [
      "title",
      "arrival",
      "departure",
      "guests",
      "guestsMore",
      "room",
      "anyRoom",
      "nights",
      "oneNight",
      "stayLength",
      "arrivalOutside",
      "departureBefore",
      "closedOn",
      "notesHint",
    ])
      assert.ok(text[key]?.trim(), `${locale} ${key}`);
  }
  assert.equal(
    bookingCopy.bookingCopy("it-IT", "stay").title,
    "Richiedi un soggiorno",
  );
  assert.match(bookingCopy.bookingCopy("it-IT", "stay").notesHint, /arrivo/);
  const valid = {
    kind: "stay",
    horizon: 365,
    nights: { min: 2, max: 21 },
    party: { max: 6 },
    rooms: [
      { id: "fico", name: "Camera del fico", detail: "2 ospiti", guests: 2 },
      { id: "torre", name: "Suite della torre", guests: 4 },
    ],
    closedDates: ["2027-11-15"],
    send: { via: "whatsapp" },
  };
  assert.doesNotThrow(() =>
    resolveExtensions(
      { ...demo, plugins: { booking: { enabled: true, options: valid } } },
      loadCatalog(root),
    ),
  );
  for (const options of [
    { ...valid, kind: "room" },
    { ...valid, horizon: 401 },
    { ...valid, nights: { min: 0 } },
    { ...valid, rooms: [{ id: "Fico", name: "x" }] },
    { ...valid, rooms: [{ id: "a", name: "x", guests: 0 }] },
  ])
    assert.throws(
      () =>
        resolveExtensions(
          { ...demo, plugins: { booking: { enabled: true, options } } },
          loadCatalog(root),
        ),
      /options are not valid/,
      JSON.stringify(options),
    );
});

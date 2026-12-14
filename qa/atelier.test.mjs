// Atelier, the template for businesses that work by appointment: its wording
// in three languages, the options its sample uses, where "Book an
// appointment" leads depending on the plugins a site enables, and the
// booking form's wording for appointments.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";
import {
  loadCatalog,
  templatePages,
  validateExtensionOptions,
} from "../src/core/extensions.mjs";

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
const copy = await load("src/templates/atelier/copy.ts");
const atelier = await load("src/templates/atelier/atelier.ts");
const booking = await load("src/plugins/booking/copy.ts");
const manifest = loadCatalog(root).templates.find(
  (item) => item.id === "atelier",
);
const sample = JSON.parse(
  fs.readFileSync(path.join(root, "src/templates/atelier/sample.json"), "utf8"),
);
const settings = sample.template.settings.atelier;

test("every label is in the options schema and worded in Italian, English and Chinese", () => {
  const schemaKeys =
    manifest.optionsSchema.properties.labels.propertyNames.enum;
  assert.deepEqual([...schemaKeys].sort(), [...copy.LABEL_KEYS].sort());
  for (const locale of ["it-IT", "en-GB", "zh-CN"]) {
    const text = copy.atelierCopy(locale);
    for (const key of copy.LABEL_KEYS)
      assert.ok(text[key]?.trim(), `${locale} has no ${key}`);
  }
  assert.equal(
    copy.atelierCopy("it-IT", { book: "Prenota ora" }).book,
    "Prenota ora",
  );
  assert.equal(copy.atelierCopy("fr-FR").book, "Book an appointment");
});

test("the sample's settings are valid options and publish the price list", () => {
  validateExtensionOptions(manifest, settings);
  assert.throws(
    () => validateExtensionOptions(manifest, { palette: "neon" }),
    /atelier options are not valid/,
  );
  const pagesFor = (options, store = sample.store) =>
    templatePages({
      template: manifest,
      options,
      profile: {
        store,
        template: { id: "atelier", settings: { atelier: options } },
      },
    }).map((page) => page.href);
  assert.deepEqual(pagesFor(settings), ["/listino"]);
  assert.deepEqual(pagesFor({}), ["/prices"]);
  assert.deepEqual(pagesFor({}, { ...sample.store, services: undefined }), []);
});

function context({ links = [], contact = {}, options = {} } = {}) {
  return {
    site: {
      identity: { name: "Studio", locale: "it-IT" },
      location: { timeZone: "Europe/Rome" },
    },
    store: {
      contact,
      services: sample.store.services,
      locations: [{ id: "a", name: "Studio", city: "Valfiorita" }],
    },
    pluginLinks: links,
    language: {
      locale: "it-IT",
      path: "",
      label: "Italiano",
      dir: "ltr",
      default: true,
    },
    options,
    capabilities: { writing: false },
  };
}
const action = (path, title) => ({
  id: path,
  kind: "action",
  path,
  href: `#${path}`,
  title,
});

test("Book an appointment opens the booking form, else a chat, else a call", () => {
  const phone = "+390000000000";
  const withBooking = atelier.atelierOf(
    context({
      links: [action("book", "Book")],
      contact: { phone, whatsapp: phone },
    }),
  );
  assert.equal(withBooking.reserveHref, "#book");
  assert.match(
    atelier.atelierOf(context({ contact: { phone, whatsapp: phone } }))
      .reserveHref,
    /^https:\/\/wa\.me\/390000000000\?text=Buongiorno/,
  );
  assert.equal(
    atelier.atelierOf(context({ contact: { phone } })).reserveHref,
    `tel:${phone}`,
  );
  assert.equal(
    atelier.atelierOf(
      context({
        links: [action("book", "Book")],
        options: { reserveHref: "https://booking.example/studio" },
      }),
    ).reserveHref,
    "https://booking.example/studio",
  );
  assert.equal(atelier.atelierOf(context()).reserveHref, undefined);
});

test("navigation follows the content; plugin actions use the site's words", () => {
  const plain = atelier.atelierOf(
    context({ links: [action("contact-form", "Contact")] }),
  );
  assert.deepEqual(
    plain.nav.map((item) => item.href),
    ["/prices", "/#stores", "/#contact"],
  );
  assert.deepEqual(
    plain.actions.map((item) => item.label),
    ["Scrivici un messaggio"],
  );
  const full = atelier.atelierOf(
    context({
      options: {
        pricesPath: "listino",
        team: [{ name: "Elena Fabbri" }],
        gallery: [{ src: "/a.jpg", alt: "A" }],
      },
    }),
  );
  assert.deepEqual(
    full.nav.map((item) => item.href),
    ["/listino", "/#team", "/#work", "/#stores", "/#contact"],
  );
  assert.equal(atelier.initials("Elena  Fabbri Rossi"), "EF");
  assert.equal(atelier.initials("ana"), "A");
});

test("the booking form's notes hint fits tables and appointments", () => {
  for (const locale of ["it-IT", "en-GB", "zh-CN"]) {
    const table = booking.bookingCopy(locale, "table");
    const appointment = booking.bookingCopy(locale, "appointment");
    assert.ok(table.notesHint && appointment.notesHint);
    assert.notEqual(table.notesHint, appointment.notesHint);
  }
  assert.equal(
    booking.bookingCopy("en-GB", "appointment", { notesHint: "Your stylist" })
      .notesHint,
    "Your stylist",
  );
});

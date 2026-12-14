// Tavola, the restaurant template: its wording in three languages, the options
// its sample uses, prices as each locale writes them, and where "Book a
// table" leads depending on the plugins a site enables.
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
const copy = await load("src/templates/tavola/copy.ts");
const tavola = await load("src/templates/tavola/tavola.ts");
const manifest = loadCatalog(root).templates.find(
  (item) => item.id === "tavola",
);
const sample = JSON.parse(
  fs.readFileSync(path.join(root, "src/templates/tavola/sample.json"), "utf8"),
);
const settings = sample.template.settings.tavola;

test("every label is in the options schema and worded in Italian, English and Chinese", () => {
  const schemaKeys =
    manifest.optionsSchema.properties.labels.propertyNames.enum;
  assert.deepEqual([...schemaKeys].sort(), [...copy.LABEL_KEYS].sort());
  for (const locale of ["it-IT", "en-GB", "zh-CN"]) {
    const text = copy.tavolaCopy(locale);
    for (const key of copy.LABEL_KEYS)
      assert.ok(text[key]?.trim(), `${locale} has no ${key}`);
    for (const id of copy.ALLERGENS) assert.ok(copy.allergenName(text, id), id);
    for (const id of copy.TAGS) assert.ok(copy.tagName(text, id), id);
  }
  assert.equal(
    copy.tavolaCopy("it-IT", { reserve: "Prenota ora" }).reserve,
    "Prenota ora",
  );
  assert.equal(copy.tavolaCopy("fr-FR").reserve, "Book a table");
});

test("the sample's settings are valid options and publish the menu page", () => {
  validateExtensionOptions(manifest, settings);
  assert.throws(
    () =>
      validateExtensionOptions(manifest, {
        menu: {
          sections: [
            {
              id: "x",
              title: "X",
              items: [{ name: "A", allergens: ["shellfish"] }],
            },
          ],
        },
      }),
    /tavola options are not valid/,
  );
  const pagesFor = (options) =>
    templatePages({
      template: manifest,
      options,
      profile: { template: { id: "tavola", settings: { tavola: options } } },
    }).map((page) => page.href);
  assert.deepEqual(pagesFor(settings), ["/menu"]);
  assert.deepEqual(pagesFor({ ...settings, menuPath: "carta" }), ["/carta"]);
  assert.deepEqual(pagesFor({}), []);
});

test("prices follow the locale and drop decimals only when every price is whole", () => {
  const view = (locale, prices) => ({
    locale,
    currency: "EUR",
    sections: [
      { items: prices.map((price) => ({ name: String(price), price })) },
    ],
  });
  const plain = (text) => text.replace(/\s/g, " ");
  assert.equal(plain(tavola.priceFormat(view("it-IT", [12, 9]))(12)), "12 €");
  assert.equal(
    plain(tavola.priceFormat(view("it-IT", [12, 9.5]))(12)),
    "12,00 €",
  );
  assert.equal(tavola.priceFormat(view("en-GB", [12, 9.5]))(9.5), "€9.50");
});

function context({
  links = [],
  contact = {},
  sections = settings.menu.sections,
  story,
} = {}) {
  return {
    site: {
      identity: { name: "Osteria", locale: "it-IT" },
      location: { timeZone: "Europe/Rome" },
    },
    store: {
      contact,
      locations: [{ id: "a", name: "Osteria", city: "Valfiorita" }],
    },
    pluginLinks: links,
    language: {
      locale: "it-IT",
      path: "",
      label: "Italiano",
      dir: "ltr",
      default: true,
    },
    options: { menu: { sections }, ...(story ? { story } : {}) },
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

test("Book a table opens the booking form, else a chat, else a call", () => {
  const phone = "+390000000000";
  const withBooking = tavola.tavolaOf(
    context({
      links: [action("book", "Book")],
      contact: { phone, whatsapp: phone },
    }),
  );
  assert.equal(withBooking.reserveHref, "#book");
  const chat = tavola.tavolaOf(
    context({ contact: { phone, whatsapp: phone } }),
  );
  assert.match(
    chat.reserveHref,
    /^https:\/\/wa\.me\/390000000000\?text=Buongiorno/,
  );
  assert.equal(
    tavola.tavolaOf(context({ contact: { phone } })).reserveHref,
    `tel:${phone}`,
  );
  assert.equal(tavola.tavolaOf(context()).reserveHref, undefined);
});

test("plugin actions are named in the site's language; navigation follows the content", () => {
  const view = tavola.tavolaOf(
    context({
      links: [
        action("cookies", "Cookie settings"),
        action("contact-form", "Contact"),
        action("other", "Other"),
      ],
    }),
  );
  assert.deepEqual(
    view.actions.map((item) => item.label),
    ["Preferenze cookie", "Scrivici un messaggio", "Other"],
  );
  assert.deepEqual(
    view.nav.map((item) => item.href),
    ["/menu", "/#stores", "/#contact"],
  );
  const full = tavola.tavolaOf(context({ story: { title: "T", text: "x" } }));
  assert.ok(full.nav.some((item) => item.href === "/#story"));
  const noMenu = tavola.tavolaOf(context({ sections: [] }));
  assert.equal(noMenu.menuHref, undefined);
  assert.equal(noMenu.featured.length, 0);
  assert.deepEqual(
    tavola.tavolaOf(context()).featured.map((dish) => dish.name),
    settings.menu.sections
      .flatMap((section) => section.items)
      .filter((dish) => dish.featured)
      .map((dish) => dish.name),
  );
});

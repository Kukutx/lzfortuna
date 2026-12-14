// The notice bar: which notices show on which day in the site's time zone,
// when a closed notice comes back, what its options accept, and that only
// templates with the site.top slot can show it.
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";
import {
  extensionOutputs,
  loadCatalog,
  resolveExtensions,
  validateExtensionOptions,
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
const schedule = await load("src/plugins/notice/schedule.ts");
const copy = await load("src/plugins/notice/copy.ts");
const catalog = loadCatalog(root);
const manifest = catalog.plugins.find((item) => item.id === "notice");
const demo = JSON.parse(
  fs.readFileSync(path.join(root, DEMO_PROFILE), "utf8"),
);

const holidays = {
  text: "Chiusi per ferie dal 10 al 24 agosto.",
  from: "2027-08-03",
  until: "2027-08-24",
  tone: "important",
};

test("a notice shows from its first to its last day, both included", () => {
  const { showsOn } = schedule;
  assert.equal(showsOn(holidays, "2027-08-02"), false);
  assert.equal(showsOn(holidays, "2027-08-03"), true);
  assert.equal(showsOn(holidays, "2027-08-24"), true);
  assert.equal(showsOn(holidays, "2027-08-25"), false);
  assert.equal(showsOn({ until: "2027-01-06" }, "2026-12-11"), true);
  assert.equal(showsOn({ from: "2027-01-07" }, "2026-12-11"), false);
  assert.equal(showsOn({}, "2026-12-11"), true);
});

test("the day comes from the site's time zone", () => {
  const { dayIn } = schedule;
  const instant = new Date("2026-12-31T23:30:00Z");
  assert.equal(dayIn(instant, "Europe/Rome"), "2027-01-01");
  assert.equal(dayIn(instant, "America/New_York"), "2026-12-31");
  assert.equal(dayIn(instant, "Not/AZone"), "2026-12-31");
});

test("ended notices and notices that end before they start are left out", () => {
  const notices = [
    holidays,
    { text: "Ended", until: "2026-12-10" },
    { text: "Backwards", from: "2027-02-01", until: "2027-01-01" },
    { text: "Open", from: "2026-12-01" },
  ];
  assert.deepEqual(
    schedule.upcoming(notices, "2026-12-11").map((notice) => notice.text),
    [holidays.text, "Open"],
  );
});

test("a closed notice comes back once its text or dates change", () => {
  const { noticeKey } = schedule;
  const key = noticeKey(holidays);
  assert.match(key, /^[0-9a-z]+$/);
  assert.equal(noticeKey({ ...holidays, tone: "info" }), key);
  assert.notEqual(noticeKey({ ...holidays, until: "2027-08-25" }), key);
  assert.notEqual(noticeKey({ ...holidays, text: `${holidays.text} ` }), key);
  assert.notEqual(
    noticeKey({ text: "a", from: "b" }),
    noticeKey({ text: "a", until: "b" }),
  );
});

test("options accept dates, safe links and the two tones only", () => {
  const valid = {
    notices: [
      { ...holidays, link: { href: "#book", label: "Prenota a settembre" } },
      { text: "Menu di Natale", link: { href: "/menu", label: "Il menù" } },
      {
        text: "Festival",
        link: { href: "https://example.com/festival", label: "Programma" },
      },
    ],
    pages: "home",
    copy: { close: "Chiudi" },
  };
  validateExtensionOptions(manifest, valid);
  for (const notices of [
    [],
    [{ text: "" }],
    [{ text: "x", from: "2027-13-01" }],
    [{ text: "x", until: "27-08-24" }],
    [{ text: "x", tone: "loud" }],
    [{ text: "x", link: { href: "javascript:alert(1)", label: "x" } }],
    [{ text: "x", link: { href: "//example.com", label: "x" } }],
    [{ text: "x", link: { href: "http://example.com", label: "x" } }],
    [{ text: "x", colour: "red" }],
  ])
    assert.throws(
      () => validateExtensionOptions(manifest, { notices }),
      /notice options are not valid/,
      JSON.stringify(notices),
    );
});

test("the wording is Italian, English or Chinese, and options replace it", () => {
  assert.equal(copy.noticeCopy("it-IT").close, "Chiudi l'avviso");
  assert.equal(copy.noticeCopy("zh-CN").label, "通知");
  assert.equal(copy.noticeCopy("fr-FR").label, "Notices");
  assert.equal(copy.noticeCopy("it-IT", { label: "News" }).label, "News");
});

test("templates with the site.top slot show the bar; others refuse it", () => {
  const plugins = {
    notice: { enabled: true, options: { notices: [holidays] } },
  };
  const supported = catalog.templates
    .filter((template) => template.slots.includes("site.top"))
    .map((template) => template.id)
    .sort();
  assert.deepEqual(supported, ["atelier", "locanda", "tavola"]);
  for (const id of supported) {
    const resolved = resolveExtensions(
      { ...demo, template: { id }, plugins },
      catalog,
    );
    assert.equal(resolved.plugins[0].slot, "site.top");
    const slot = extensionOutputs(resolved).find((output) =>
      output.target.endsWith("plugins-site-top.generated.tsx"),
    );
    assert.match(slot.contents, /@\/plugins\/notice\/notice/);
  }
  assert.throws(
    () =>
      resolveExtensions(
        { ...demo, template: { id: "classic" }, plugins },
        catalog,
      ),
    /slot site\.top is not supported by classic/,
  );
});

test("a notice may link to a template page or an enabled plugin's action only", async () => {
  const { prepareContent } = await import("../scripts/content-build.mjs");
  const sample = JSON.parse(
    fs.readFileSync(
      path.join(root, "src/templates/atelier/sample.json"),
      "utf8",
    ),
  );
  const merge = (base, overlay) =>
    Object.fromEntries(
      [...new Set([...Object.keys(base), ...Object.keys(overlay)])].map(
        (key) => {
          const [a, b] = [base[key], overlay[key]];
          const objects = [a, b].every(
            (value) =>
              value && typeof value === "object" && !Array.isArray(value),
          );
          return [key, objects ? merge(a, b) : (b ?? a)];
        },
      ),
    );
  const profile = (plugins) => ({
    ...merge(demo, sample),
    template: { id: "atelier", settings: sample.template.settings },
    plugins,
  });
  const notice = {
    enabled: true,
    options: {
      notices: [
        { text: "Prenota", link: { href: "#book", label: "Prenota" } },
        { text: "Prezzi", link: { href: "/listino", label: "Listino" } },
      ],
    },
  };
  const booking = { enabled: true, options: { kind: "appointment" } };
  const plan = await prepareContent(root, profile({ booking, notice }));
  assert.ok(plan.routes.includes("/listino"));
  await assert.rejects(
    prepareContent(root, profile({ notice })),
    /Unknown section: #book/,
  );
});

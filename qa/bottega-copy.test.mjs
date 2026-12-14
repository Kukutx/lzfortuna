// Bottega's interface wording: every label the options schema accepts exists
// in Italian, English and Chinese, and so do the default help entries and steps.
import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";
import { loadCatalog } from "../src/core/extensions.mjs";

const root = path.resolve(import.meta.dirname, "..");
const bundled = await esbuild.build({
  absWorkingDir: root,
  entryPoints: [path.join(root, "src/templates/bottega/copy.ts")],
  bundle: true,
  write: false,
  format: "esm",
  platform: "node",
  logLevel: "silent",
});
const copy = await import(
  `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].contents).toString("base64")}`
);
const manifest = loadCatalog(root).templates.find(
  (item) => item.id === "bottega",
);

test("Bottega speaks Italian, English and Chinese", () => {
  const keys = manifest.optionsSchema.properties.labels.propertyNames.enum;
  const italian = copy.bottegaCopy("it-IT");
  assert.deepEqual(Object.keys(italian).sort(), [...keys].sort());
  // storesIntro is empty by design: it hides that paragraph.
  for (const locale of ["it-IT", "en-GB", "zh-CN"]) {
    const text = copy.bottegaCopy(locale);
    assert.deepEqual(Object.keys(text).sort(), Object.keys(italian).sort());
    for (const [key, value] of Object.entries(text))
      if (key !== "storesIntro") assert.ok(value.trim(), `${locale}: ${key}`);
    for (const services of [true, false])
      for (const action of copy.defaultQuickActions(locale, services))
        assert.ok(action.title && action.detail && action.message, locale);
    assert.equal(copy.defaultSteps(locale).length, 3);
  }
  assert.notEqual(
    copy.bottegaCopy("zh-CN").call,
    copy.bottegaCopy("en-US").call,
  );
  assert.equal(copy.bottegaCopy("fr-FR").call, "Call");
});

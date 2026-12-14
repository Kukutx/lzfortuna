// The setup wizard: answers can be piped, and a store template that needs
// content the profile lacks starts from its sample instead of failing after
// the last question.
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { PassThrough } from "node:stream";
import { createPrompt } from "../scripts/prompt.mjs";
import { configureExtensions } from "../scripts/extension-wizard.mjs";
import {
  fillFromSample,
  readTemplateSample,
} from "../scripts/template-sample.mjs";
import { DEMO_PROFILE } from "../src/core/profile-files.mjs";

const root = path.resolve(import.meta.dirname, "..");
const demo = () =>
  JSON.parse(fs.readFileSync(path.join(root, DEMO_PROFILE), "utf8"));

function piped(text, options) {
  const input = new PassThrough();
  const output = new PassThrough();
  output.resume();
  input.end(text);
  return createPrompt({ input, output, ...options });
}

/** A prompt that answers from a list and records the questions. */
function scripted(answers) {
  const asked = [];
  return {
    asked,
    async question(label) {
      asked.push(label);
      if (!answers.length) throw new Error(`No answer left for: ${label}`);
      return answers.shift();
    },
  };
}

test("piped answers reach every question, even when they arrive at once", async () => {
  const prompt = piped("Forno Rossi\n\nBologna\n");
  assert.equal(await prompt.question("Name: "), "Forno Rossi");
  assert.equal(await prompt.question("Company: "), "");
  assert.equal(await prompt.question("City: "), "Bologna");
  prompt.close();
});

test("answers that end early stop the wizard instead of looping", async () => {
  const prompt = piped("only one\n", {
    onEnd: () => {
      throw new Error("ended");
    },
  });
  assert.equal(await prompt.question("First: "), "only one");
  await assert.rejects(prompt.question("Second: "), /ended/);
  prompt.close();
});

test("a sample fills only what the profile lacks", () => {
  const sample = readTemplateSample(root, "tavola");
  assert.ok(sample?.store, "Tavola has a sample with a store");
  const profile = demo();
  const filled = fillFromSample(profile, sample, "tavola");
  assert.deepEqual(filled.store, sample.store);
  assert.deepEqual(filled.site, profile.site, "the author's identity stays");
  assert.deepEqual(filled.hero, profile.hero);
  assert.deepEqual(
    filled.template.settings.tavola,
    sample.template.settings.tavola,
  );
  assert.equal(profile.store, undefined, "the input is not changed");
  const own = { ...profile, store: { locations: [] } };
  own.template = { id: "tavola", settings: { tavola: { cuisine: "Own" } } };
  const kept = fillFromSample(own, sample, "tavola");
  assert.deepEqual(kept.store, { locations: [] });
  assert.deepEqual(kept.template.settings.tavola, { cuisine: "Own" });
  assert.equal(readTemplateSample(root, "classic"), null);
});

test("choosing a store template without its content offers the sample", async () => {
  const plugins = Array(20).fill("n");
  const accepted = demo();
  const yes = scripted(["tavola", "", "", ...plugins]);
  await configureExtensions(yes, accepted, root);
  assert.equal(accepted.template.id, "tavola");
  assert.ok(accepted.store.locations.length, "the sample's store came along");
  assert.match(yes.asked[1], /Tavola needs store.*\n.*sample content/s);

  // Declining asks for another template; the profile gains nothing.
  const declined = demo();
  const no = scripted(["tavola", "n", "classic", "", ...plugins]);
  await configureExtensions(no, declined, root);
  assert.equal(declined.template.id, "classic");
  assert.equal(declined.store, undefined);
});

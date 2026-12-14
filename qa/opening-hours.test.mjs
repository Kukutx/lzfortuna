// The shared opening-hours library: calendar arithmetic in a location's time
// zone and the dates and times a booking form offers. The status line has its
// own tests in bottega-hours.test.mjs.
import assert from "node:assert/strict";
import path from "node:path";
import test from "node:test";
import * as esbuild from "esbuild";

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
const calendar = await load("src/lib/opening-hours/calendar.ts");
const schedule = await load("src/lib/opening-hours/schedule.ts");
const days = await load("src/lib/opening-hours/days.ts");

const lunchAndDinner = [
  {
    days: ["tu", "we", "th", "fr", "sa", "su"],
    opens: "12:00",
    closes: "14:30",
  },
  { days: ["tu", "we", "th", "fr", "sa"], opens: "19:00", closes: "22:30" },
];
const rules = { interval: 30, duration: 90, notice: 120, horizon: 7 };
/** An instant from a wall-clock time in Rome (UTC+1 in winter). */
const rome = (iso) => new Date(`${iso}:00+01:00`);

test("ISO dates parse strictly and carry their weekday", () => {
  assert.deepEqual(calendar.parseIsoDate("2026-12-11"), {
    year: 2026,
    month: 12,
    day: 11,
    weekday: "fr",
  });
  assert.equal(calendar.parseIsoDate("2026-02-30"), null);
  assert.equal(calendar.parseIsoDate("2026-2-3"), null);
  assert.deepEqual(calendar.addDays(calendar.parseIsoDate("2026-12-31"), 1), {
    year: 2027,
    month: 1,
    day: 1,
    weekday: "fr",
  });
  assert.equal(
    calendar.isoDate({ year: 2027, month: 3, day: 9 }),
    "2027-03-09",
  );
});

test("the wall clock follows the location's time zone, not the visitor's", () => {
  const instant = new Date("2026-12-11T23:30:00Z");
  assert.deepEqual(calendar.wallClock(instant, "Europe/Rome"), {
    date: { year: 2026, month: 12, day: 12, weekday: "sa" },
    minute: 30,
  });
  assert.equal(calendar.wallClock(instant, "America/New_York").date.day, 11);
});

test("times run every interval and the last leaves the visit's length before closing", () => {
  const friday = calendar.parseIsoDate("2026-12-11");
  assert.deepEqual(schedule.timesOn(lunchAndDinner, friday, rules), [
    "12:00",
    "12:30",
    "13:00",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
  ]);
  const monday = calendar.parseIsoDate("2026-12-14");
  assert.deepEqual(schedule.timesOn(lunchAndDinner, monday, rules), []);
  // A closing at or before the opening runs to midnight.
  const late = [{ days: ["fr"], opens: "22:00", closes: "00:00" }];
  assert.deepEqual(
    schedule.timesOn(late, friday, { interval: 60, duration: 60, notice: 0 }),
    ["22:00", "23:00"],
  );
});

test("bookable days skip closed weekdays, closures, holidays and short notice", () => {
  const days = schedule.bookableDays(
    lunchAndDinner,
    { ...rules, closedDates: ["2026-12-12"], closedOnHolidays: true },
    "Europe/Rome",
    "IT",
    rome("2026-12-11T18:00"),
  );
  assert.deepEqual(
    days.map((day) => day.iso),
    // Saturday is a closure, Monday a weekly rest.
    ["2026-12-11", "2026-12-13", "2026-12-15", "2026-12-16", "2026-12-17"],
  );
  // At 18:00 with two hours' notice, tonight starts at 20:00.
  assert.deepEqual(days[0].times, ["20:00", "20:30", "21:00"]);
  const christmas = schedule.bookableDays(
    lunchAndDinner,
    { ...rules, closedOnHolidays: true },
    "Europe/Rome",
    "IT",
    rome("2026-12-24T09:00"),
  );
  assert.ok(!christmas.some((day) => day.iso === "2026-12-25"));
  assert.ok(!christmas.some((day) => day.iso === "2026-12-26"));
  assert.ok(christmas.some((day) => day.iso === "2026-12-27"));
});

test("notice carries past midnight into the next day", () => {
  const days = schedule.bookableDays(
    lunchAndDinner,
    { ...rules, notice: 16 * 60 },
    "Europe/Rome",
    "IT",
    rome("2026-12-10T22:00"),
  );
  // 22:00 plus sixteen hours is 14:00 the next day: lunch is gone, dinner stays.
  assert.equal(days[0].iso, "2026-12-11");
  assert.deepEqual(days[0].times.slice(0, 2), ["19:00", "19:30"]);
});

test("day helpers name days in the site language and convert times", () => {
  assert.equal(days.dayName("mo", "it-IT"), "lunedì");
  assert.equal(days.dayName("su", "en-GB", "short"), "Sun");
  assert.equal(days.timeOf(days.minutesOf("09:05") + 600), "19:05");
  assert.equal(days.fill("{a} and {b}", { a: "x" }), "x and {b}");
});

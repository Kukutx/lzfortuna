// Places: the address and hours wording store templates and the map plugin
// share, directions links, and the map embed that loads only on request.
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
const places = await load("src/lib/places.ts");
const embed = await load("src/plugins/map/embed.ts");

const shop = {
  name: "Casa Lunari",
  street: "Via dei Tigli, 12",
  postalCode: "12345",
  city: "Valfiorita",
  region: "VF",
  openingHours: [
    {
      days: ["mo", "tu", "we", "th", "fr", "sa"],
      opens: "09:00",
      closes: "13:00",
    },
    {
      days: ["mo", "tu", "we", "th", "fr", "sa"],
      opens: "15:00",
      closes: "19:30",
    },
  ],
};

test("an address reads as one line and leads to a map search once its street is known", () => {
  assert.equal(
    places.fullAddress(shop),
    "Via dei Tigli, 12, 12345 Valfiorita (VF)",
  );
  assert.equal(places.fullAddress({ city: "Valfiorita" }), "");
  assert.match(
    places.mapsUrl(shop),
    /query=Via%20dei%20Tigli%2C%2012%2C%2012345%20Valfiorita%2C%20VF$/,
  );
  assert.match(
    places.mapsUrl({ ...shop, mapName: "Lunari" }),
    /query=Lunari%2C%20Valfiorita$/,
  );
  assert.equal(places.mapsUrl({ city: "Valfiorita" }), undefined);
});

test("hours read as written, or are grouped from the machine-readable ones", () => {
  assert.equal(
    places.hoursText({ ...shop, hours: "Sempre aperto" }, "it-IT"),
    "Sempre aperto",
  );
  assert.equal(
    places.hoursText(shop, "it-IT"),
    "Lunedì–sabato\n09:00–13:00\n15:00–19:30",
  );
});

test("directions open the visitor's maps app at the point", () => {
  const links = places.directionsUrls(45.4642, 9.19, "Casa Lunari");
  assert.equal(
    links.google,
    "https://www.google.com/maps/dir/?api=1&destination=45.4642,9.19",
  );
  assert.equal(
    links.apple,
    "https://maps.apple.com/?daddr=45.4642,9.19&q=Casa%20Lunari",
  );
  assert.match(links.osm, /mlat=45\.4642&mlon=9\.19/);
});

test("the map embed frames the point with a marker on OpenStreetMap", () => {
  const url = new URL(embed.embedUrl(45.4642, 9.19, 16));
  assert.equal(
    url.origin + url.pathname,
    "https://www.openstreetmap.org/export/embed.html",
  );
  assert.equal(url.searchParams.get("marker"), "45.4642,9.19");
  const [west, south, east, north] = url.searchParams
    .get("bbox")
    .split(",")
    .map(Number);
  assert.ok(west < 9.19 && east > 9.19 && south < 45.4642 && north > 45.4642);
  const wider = new URL(embed.embedUrl(45.4642, 9.19, 12)).searchParams
    .get("bbox")
    .split(",")
    .map(Number);
  assert.ok(wider[2] - wider[0] > east - west, "a lower zoom shows more");
});

test("the week reads Monday to Sunday with each day's openings", () => {
  const week = places.weekOf(
    {
      city: "Valfiorita",
      openingHours: [
        { days: ["tu", "we"], opens: "19:30", closes: "23:00" },
        { days: ["tu"], opens: "12:30", closes: "14:30" },
      ],
    },
    "it-IT",
  );
  assert.deepEqual(
    week.map((row) => [row.name, row.ranges]),
    [
      ["Lunedì", []],
      ["Martedì", ["12:30–14:30", "19:30–23:00"]],
      ["Mercoledì", ["19:30–23:00"]],
      ["Giovedì", []],
      ["Venerdì", []],
      ["Sabato", []],
      ["Domenica", []],
    ],
  );
  assert.deepEqual(places.weekOf({ city: "X" }, "it-IT"), []);
});

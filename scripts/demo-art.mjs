// Generates the neutral artwork of the demo profile: phone and desktop
// mock-ups of its example projects, the landscapes of its photography section
// and the ridge of its interlude, drawn with shapes only (no text, fonts or
// photographs), so they render the same everywhere and carry no third-party
// product, brand, likeness or photograph. The mock-ups, icons and ridge are
// published as SVG. The landscapes stand in for photographs, so they are
// published as photographs are, as WebP: the image optimizer then resizes them
// like an author's photos, where an SVG would bypass it. Run after changing
// the designs:
//
//   node scripts/demo-art.mjs
//
// The output is committed under public/assets/showcase/, and the same run
// records it in qa/assets-manifest.json.
import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { pathToFileURL } from "node:url";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
export const DEMO_ART_DIRECTORY = "public/assets/showcase";

/** One palette per example project; `dark` selects the phone's UI theme. */
export const DEMO_PROJECTS = {
  tickets: {
    dark: true,
    accent: ["#7c5cff", "#c06bff"],
    cards: [
      ["#3b2a8f", "#7c5cff"],
      ["#1f5f8b", "#4fc3f7"],
      ["#8f2a5a", "#ff6b9a"],
      ["#2a8f6a", "#6bffb8"],
    ],
  },
  notes: {
    dark: false,
    accent: ["#c8553d", "#e9a06b"],
    cards: [
      ["#f2d7c4", "#e9a06b"],
      ["#d8e2c8", "#9bb97a"],
      ["#f3e3b4", "#e0b84f"],
      ["#e4d4ea", "#b58cc8"],
    ],
  },
  atlas: {
    dark: false,
    accent: ["#138a7e", "#5cc8b0"],
    cards: [
      ["#cfeee6", "#5cc8b0"],
      ["#d7e8f7", "#6aa9e0"],
      ["#f6e7c8", "#e6b85c"],
      ["#e2f0d0", "#93c46a"],
    ],
  },
  habits: {
    dark: false,
    accent: ["#2f9e5b", "#8fd16a"],
    cards: [
      ["#e3f5e9", "#8fd16a"],
      ["#fff1d6", "#ffc46b"],
      ["#e6eefc", "#7aa2f7"],
      ["#fde4e4", "#f28b82"],
    ],
  },
  gallery: {
    dark: true,
    accent: ["#ff8a5c", "#ffd36b"],
    cards: [
      ["#1d3557", "#e76f51"],
      ["#264653", "#e9c46a"],
      ["#3d2c5e", "#f4a261"],
      ["#0b3d3a", "#2a9d8f"],
    ],
  },
  studio: {
    dark: false,
    accent: ["#ff7a45", "#ffb36b"],
    cards: [
      ["#ffe4d6", "#ff9a6b"],
      ["#e1ecff", "#7aa7ff"],
      ["#e9f7ee", "#6fcf97"],
      ["#f3e8ff", "#b48cff"],
    ],
  },
};

const round = (value) => Math.round(value * 10) / 10;

function gradient(id, [from, to], angle = 135) {
  const radians = (angle * Math.PI) / 180;
  const x = round(50 - Math.cos(radians) * 50);
  const y = round(50 - Math.sin(radians) * 50);
  return `<linearGradient id="${id}" x1="${x}%" y1="${y}%" x2="${round(100 - x)}%" y2="${round(100 - y)}%"><stop offset="0" stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
}

function lines(x, y, widths, color, height = 14, gap = 12) {
  return widths
    .map(
      (width, index) =>
        `<rect x="${x}" y="${y + index * (height + gap)}" width="${width}" height="${height}" rx="${height / 2}" fill="${color}"/>`,
    )
    .join("");
}

/** A phone screen of the project's app: search, chips, a hero card, a grid. */
function phone(id, palette, x, y, scale, variant) {
  const width = 420;
  const height = 860;
  const ui = palette.dark
    ? { body: "#121218", surface: "#1e1e28", text: "#e9e9f2", muted: "#5d5d70" }
    : {
        body: "#fbfaf7",
        surface: "#ffffff",
        text: "#2b2b33",
        muted: "#c9c7c0",
      };
  const parts = [];
  // Frame and screen.
  parts.push(
    `<rect width="${width}" height="${height}" rx="64" fill="${palette.dark ? "#050507" : "#1b1b1f"}"/>`,
    `<rect x="14" y="14" width="${width - 28}" height="${height - 28}" rx="52" fill="${ui.body}"/>`,
    `<rect x="${width / 2 - 60}" y="30" width="120" height="34" rx="17" fill="#050507"/>`,
  );
  // Status bar.
  parts.push(
    lines(48, 40, [54], ui.text, 12),
    `<rect x="${width - 104}" y="40" width="56" height="12" rx="6" fill="${ui.text}"/>`,
  );
  // Search field.
  parts.push(
    `<rect x="36" y="92" width="${width - 72}" height="52" rx="16" fill="${ui.surface}" stroke="${ui.muted}" stroke-opacity="0.35"/>`,
    `<circle cx="64" cy="118" r="9" fill="none" stroke="${ui.muted}" stroke-width="3"/>`,
    lines(84, 112, [150], ui.muted, 12),
  );
  // Category chips.
  for (let index = 0; index < 5; index++) {
    const cx = 64 + index * 73;
    parts.push(
      `<circle cx="${cx}" cy="186" r="22" fill="${index === variant % 5 ? `url(#${id}-accent)` : ui.surface}" stroke="${ui.muted}" stroke-opacity="0.3"/>`,
      `<rect x="${cx - 20}" y="218" width="40" height="9" rx="4.5" fill="${ui.muted}"/>`,
    );
  }
  // Hero card.
  parts.push(
    `<rect x="36" y="250" width="${width - 72}" height="200" rx="26" fill="url(#${id}-card${variant % 4})"/>`,
    `<circle cx="${width - 96}" cy="318" r="46" fill="#ffffff" fill-opacity="0.22"/>`,
    lines(62, 380, [170, 110], "#ffffff", 16, 14),
  );
  // Section title and a two-by-two grid.
  parts.push(lines(36, 478, [180], ui.text, 18));
  const cell = (width - 72 - 18) / 2;
  for (let index = 0; index < 4; index++) {
    const cx = 36 + (index % 2) * (cell + 18);
    const cy = 514 + Math.floor(index / 2) * 158;
    parts.push(
      `<rect x="${round(cx)}" y="${cy}" width="${round(cell)}" height="102" rx="20" fill="url(#${id}-card${(index + variant + 1) % 4})"/>`,
      lines(
        round(cx + 4),
        cy + 114,
        [round(cell * 0.72), round(cell * 0.44)],
        ui.muted,
        10,
        8,
      ),
    );
  }
  // Home indicator.
  parts.push(
    `<rect x="${width / 2 - 70}" y="${height - 34}" width="140" height="8" rx="4" fill="${ui.text}" fill-opacity="0.5"/>`,
  );
  return `<g transform="translate(${round(x)} ${round(y)}) scale(${scale})" filter="url(#${id}-shadow)">${parts.join("")}</g>`;
}

function definitions(id, palette) {
  return `<defs>${gradient(`${id}-accent`, palette.accent)}${palette.cards
    .map((colors, index) =>
      gradient(`${id}-card${index}`, colors, 120 + index * 20),
    )
    .join(
      "",
    )}<filter id="${id}-shadow" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="24" stdDeviation="28" flood-color="#0b0b14" flood-opacity="0.22"/></filter></defs>`;
}

const svg = (width, height, label, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${label}">${body}</svg>\n`;

/** Three phones for wide screens, the middle one raised. */
export function desktopArt(key) {
  const palette = DEMO_PROJECTS[key];
  const id = `${key}-d`;
  return svg(
    2000,
    1206,
    `Example ${key} app screens`,
    definitions(id, palette) +
      phone(id, palette, 150, 150, 1.12, 0) +
      phone(id, palette, 1380, 150, 1.12, 2) +
      phone(id, palette, 765, 70, 1.24, 1),
  );
}

/** Two phones side by side for narrow screens. */
export function mobileArt(key) {
  const palette = DEMO_PROJECTS[key];
  const id = `${key}-m`;
  return svg(
    2000,
    1744,
    `Example ${key} app screens`,
    definitions(id, palette) +
      phone(id, palette, 190, 110, 1.78, 1) +
      phone(id, palette, 1060, 170, 1.7, 2),
  );
}

/** An app icon: a rounded square in the accent gradient with a simple mark. */
export function iconArt(key) {
  const palette = DEMO_PROJECTS[key];
  const id = `${key}-i`;
  const marks = {
    tickets: `<rect x="300" y="380" width="424" height="264" rx="48" fill="#fff"/><circle cx="300" cy="512" r="44" fill="url(#${id}-accent)"/><circle cx="724" cy="512" r="44" fill="url(#${id}-accent)"/>`,
    notes: `<rect x="330" y="280" width="364" height="464" rx="40" fill="#fff"/>${lines(390, 380, [244, 200, 244, 150], palette.accent[0], 28, 36)}`,
    atlas: `<path d="M512 250c-110 0-190 84-190 186 0 140 190 338 190 338s190-198 190-338c0-102-80-186-190-186z" fill="#fff"/><circle cx="512" cy="436" r="70" fill="url(#${id}-accent)"/>`,
    habits: `<circle cx="512" cy="512" r="230" fill="none" stroke="#fff" stroke-width="64" stroke-dasharray="1100 400" stroke-linecap="round" transform="rotate(-90 512 512)"/>`,
    gallery: `<rect x="290" y="310" width="444" height="404" rx="44" fill="#fff"/><path d="M330 670l130-150 90 100 60-60 84 110z" fill="url(#${id}-accent)"/><circle cx="640" cy="420" r="40" fill="url(#${id}-accent)"/>`,
    studio: `<rect x="300" y="300" width="190" height="190" rx="36" fill="#fff"/><rect x="534" y="300" width="190" height="190" rx="95" fill="#fff"/><rect x="300" y="534" width="424" height="190" rx="36" fill="#fff" fill-opacity="0.8"/>`,
  };
  return svg(
    1024,
    1024,
    `Example ${key} app icon`,
    `<defs>${gradient(`${id}-accent`, palette.accent)}</defs><rect width="1024" height="1024" rx="228" fill="url(#${id}-accent)"/>${marks[key]}`,
  );
}

/** A desktop app window: sidebar, toolbar and a grid of panels. */
export function windowArt(key, variant) {
  const palette = DEMO_PROJECTS[key];
  const id = `${key}-w${variant}`;
  const panels = [];
  for (let index = 0; index < 6; index++) {
    const x = 640 + (index % 3) * 400;
    const y = 330 + Math.floor(index / 3) * 360;
    panels.push(
      `<rect x="${x}" y="${y}" width="360" height="240" rx="22" fill="url(#${id}-card${(index + variant) % 4})"/>`,
      lines(x + 4, y + 262, [240, 160], "#c9c7c0", 14, 12),
    );
  }
  const sidebar = Array.from(
    { length: 7 },
    (_, index) =>
      `<rect x="250" y="${340 + index * 64}" width="${index === variant % 7 ? 300 : 220}" height="${index === variant % 7 ? 44 : 16}" rx="${index === variant % 7 ? 12 : 8}" fill="${index === variant % 7 ? `url(#${id}-accent)` : "#d8d6cf"}" transform="translate(0 ${index === variant % 7 ? -14 : 0})"/>`,
  ).join("");
  return svg(
    2000,
    1250,
    `Example ${key} desktop screen ${variant + 1}`,
    `${definitions(id, palette)}<g filter="url(#${id}-shadow)"><rect x="180" y="130" width="1640" height="990" rx="36" fill="#fbfaf7"/></g><rect x="180" y="130" width="1640" height="76" rx="36" fill="#efede7"/><rect x="180" y="170" width="1640" height="36" fill="#efede7"/>${["#ff6159", "#ffbd2e", "#28c941"].map((color, index) => `<circle cx="${240 + index * 40}" cy="168" r="13" fill="${color}"/>`).join("")}<rect x="180" y="206" width="420" height="914" fill="#f4f2ec"/>${sidebar}<rect x="640" y="250" width="${420 + variant * 60}" height="34" rx="17" fill="#2b2b33"/>${panels.join("")}`,
  );
}

/** A small card for a badge preview: the award or mention as a panel. */
export function badgeArt(key) {
  const palette = DEMO_PROJECTS[key];
  const id = `${key}-b`;
  return svg(
    896,
    1036,
    `Example ${key} mention`,
    `<defs>${gradient(`${id}-accent`, palette.accent)}</defs><rect width="896" height="1036" rx="56" fill="#ffffff"/><rect x="64" y="64" width="768" height="520" rx="40" fill="url(#${id}-accent)"/><circle cx="448" cy="324" r="132" fill="#fff" fill-opacity="0.9"/><path d="M448 236l27 55 61 9-44 43 10 61-54-29-54 29 10-61-44-43 61-9z" fill="url(#${id}-accent)"/>${lines(96, 650, [560, 480, 620, 360], "#d8d6cf", 26, 30)}`,
  );
}

/** A small deterministic generator, so every run draws the same files. */
function random(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
}

/**
 * A filled ridge across the width with `points` samples between two heights:
 * `peaks` alternates summits and valleys, otherwise the line wanders.
 */
function ridge(next, width, height, top, depth, points, color, peaks = false) {
  const step = width / points;
  let y = top + next() * depth;
  const path = [`M0 ${height}`, `L0 ${round(y)}`];
  for (let index = 1; index <= points; index++) {
    if (peaks)
      y = top + depth * (index % 2 ? next() * 0.35 : 0.6 + next() * 0.4);
    else {
      y += (next() - 0.5) * depth * 0.8;
      // Reflect at the bounds, so the line never runs flat along them.
      if (y < top) y = 2 * top - y;
      if (y > top + depth) y = 2 * (top + depth) - y;
    }
    path.push(`L${round(index * step)} ${round(y)}`);
  }
  path.push(`L${width} ${height}Z`);
  return `<path d="${path.join("")}" fill="${color}"/>`;
}

/** Pines along the foot of a scene. */
function pines(next, width, base, count, color, size) {
  return Array.from({ length: count }, () => {
    const x = round(next() * width);
    const tall = round(size * (0.6 + next() * 0.8));
    const half = round(tall * 0.28);
    return `<path d="M${x} ${round(base - tall)}L${round(x + half)} ${base}H${round(x - half)}Z" fill="${color}"/>`;
  }).join("");
}

/**
 * The photography section's example scenes: sky, a light, three ridges and
 * a foreground, one mood each.
 */
export const DEMO_SCENES = [
  {
    sky: ["#fbd38d", "#f6ad55"],
    light: "#fff5d6",
    hills: ["#e9967a", "#c0605a", "#7a3b4f", "#3d2236"],
    seed: 3,
  },
  {
    sky: ["#0f2027", "#2c5364"],
    light: "#f1f5f9",
    hills: ["#25485a", "#1b3646", "#122633", "#0a161e"],
    stars: true,
    seed: 7,
  },
  {
    sky: ["#d9e7ef", "#f4f1ea"],
    light: "#ffffff",
    hills: ["#b9cbd3", "#8fa9b4", "#5e7f8c", "#30505c"],
    fog: true,
    trees: true,
    seed: 11,
  },
  {
    sky: ["#a1c4fd", "#c2e9fb"],
    light: "#fffbe8",
    hills: ["#7fb3d5", "#5b8fb0", "#2f6690", "#16425b"],
    sea: true,
    seed: 19,
  },
  {
    sky: ["#ffecd2", "#fcb69f"],
    light: "#fff7ec",
    hills: ["#f3a683", "#d9825b", "#a85d3c", "#5c3424"],
    seed: 23,
  },
  {
    sky: ["#c9d6ff", "#e2e2e2"],
    light: "#ffffff",
    hills: ["#dfe7f2", "#b8c6db", "#8a9bb3", "#55657c"],
    trees: true,
    seed: 29,
  },
  {
    sky: ["#43cea2", "#185a9d"],
    light: "#effff9",
    hills: ["#2f8f83", "#21706f", "#165157", "#0c3138"],
    trees: true,
    seed: 31,
  },
  {
    sky: ["#2b1055", "#7597de"],
    light: "#fde2ff",
    hills: ["#5b4b8a", "#43386b", "#2d264b", "#18142a"],
    stars: true,
    sea: true,
    seed: 37,
  },
  {
    sky: ["#f8f4e3", "#e9d9b5"],
    light: "#ffffff",
    hills: ["#d6c49a", "#b8a273", "#8c7650", "#5a4a32"],
    seed: 41,
  },
  {
    sky: ["#ff9a8b", "#ff6a88"],
    light: "#ffe3d8",
    hills: ["#d65a76", "#a8435f", "#702c45", "#3b1827"],
    sea: true,
    seed: 43,
  },
  {
    sky: ["#e0eafc", "#cfdef3"],
    light: "#ffffff",
    hills: ["#a9c1d9", "#7f9fbd", "#55789b", "#2e4a66"],
    fog: true,
    seed: 47,
  },
  {
    sky: ["#134e5e", "#71b280"],
    light: "#f6ffe9",
    hills: ["#4f8c6a", "#3a6f55", "#28533f", "#16352a"],
    trees: true,
    fog: true,
    seed: 53,
  },
];

export function sceneArt(index) {
  const scene = DEMO_SCENES[index];
  const next = random(scene.seed);
  const width = 1125;
  const height = 2000;
  const id = `scene-${index + 1}`;
  const parts = [
    `<rect width="${width}" height="${height}" fill="url(#${id}-sky)"/>`,
  ];
  if (scene.stars)
    for (let star = 0; star < 70; star++)
      parts.push(
        `<circle cx="${round(next() * width)}" cy="${round(next() * height * 0.5)}" r="${round(1.5 + next() * 2.5)}" fill="#ffffff" fill-opacity="${round(0.35 + next() * 0.6)}"/>`,
      );
  const sunX = round(width * (0.25 + next() * 0.5));
  const sunY = round(height * (0.2 + next() * 0.16));
  parts.push(
    `<circle cx="${sunX}" cy="${sunY}" r="260" fill="${scene.light}" fill-opacity="0.18"/>`,
    `<circle cx="${sunX}" cy="${sunY}" r="120" fill="${scene.light}" fill-opacity="0.92"/>`,
  );
  scene.hills.slice(0, 3).forEach((color, layer) => {
    parts.push(
      ridge(
        next,
        width,
        height,
        height * (0.42 + layer * 0.1),
        260 - layer * 50,
        9 + layer * 3,
        color,
        layer === 0,
      ),
    );
    if (scene.fog)
      parts.push(
        `<rect y="${round(height * (0.5 + layer * 0.1))}" width="${width}" height="220" fill="url(#${id}-fog)"/>`,
      );
  });
  if (scene.sea) {
    const waterline = round(height * 0.74);
    parts.push(
      `<rect y="${waterline}" width="${width}" height="${height - waterline}" fill="${scene.hills[3]}"/>`,
    );
    for (let line = 0; line < 9; line++)
      parts.push(
        `<rect x="${round(sunX - 150 + next() * 60 - line * 6)}" y="${waterline + 40 + line * 56}" width="${round(300 - line * 20 + next() * 40)}" height="10" rx="5" fill="${scene.light}" fill-opacity="${round(0.55 - line * 0.05)}"/>`,
      );
  } else {
    parts.push(
      ridge(next, width, height, height * 0.76, 140, 6, scene.hills[3]),
    );
    if (scene.trees)
      parts.push(pines(next, width, height * 0.86, 14, scene.hills[3], 300));
  }
  return svg(
    width,
    height,
    `Example landscape ${index + 1}`,
    `<defs>${gradient(`${id}-sky`, scene.sky, 90)}<linearGradient id="${id}-fog" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity="0"/><stop offset="0.5" stop-color="#ffffff" stop-opacity="0.5"/><stop offset="1" stop-color="#ffffff" stop-opacity="0"/></linearGradient></defs>${parts.join("")}`,
  );
}

/** The interlude's wide ridge: green layers on a transparent sky. */
export function ridgeArt() {
  const next = random(61);
  const width = 1920;
  const height = 765;
  const layers = ["#c9d8b6", "#9fbf86", "#77a05f", "#4f7a44", "#2f5530"];
  const parts = layers.map((color, layer) =>
    ridge(
      next,
      width,
      height,
      40 + layer * 110,
      240 - layer * 30,
      8 + layer * 4,
      color,
      layer < 2,
    ),
  );
  parts.push(pines(next, width, height - 70, 26, "#24432a", 120));
  return svg(width, height, "Example mountain ridge", parts.join(""));
}

export function demoArtFiles() {
  const files = {};
  for (const key of Object.keys(DEMO_PROJECTS)) {
    files[`${key}-icon.svg`] = iconArt(key);
    if (key === "studio") {
      for (let index = 0; index < 5; index++)
        files[`${key}-window-${index + 1}.svg`] = windowArt(key, index);
      files[`${key}-mention.svg`] = badgeArt(key);
    } else {
      files[`${key}-desktop.svg`] = desktopArt(key);
      files[`${key}-mobile.svg`] = mobileArt(key);
    }
  }
  files["ridge.svg"] = ridgeArt();
  return files;
}

/** The drawing behind each landscape photo, by file name. */
export function demoPhotoSources() {
  return Object.fromEntries(
    DEMO_SCENES.map((_, index) => [
      `scene-${String(index + 1).padStart(2, "0")}.webp`,
      sceneArt(index),
    ]),
  );
}

export function renderPhoto(source) {
  return sharp(Buffer.from(source)).webp({ quality: 82, effort: 6 }).toBuffer();
}

/** Largest mean difference, per channel on a 0 to 255 scale, between a
 * landscape and its photo. Compression and the rasterizer of each platform
 * stay well under it (about 0.6); a different drawing is far above it (about
 * 100 between two scenes). */
export const PHOTO_TOLERANCE = 4;

/** Mean difference between a drawing and a photo, compared at a size where
 * lossy compression and small rasterizer differences average out. */
export async function photoDifference(source, photo) {
  const probe = (input) =>
    sharp(input)
      .resize(75, 133, { fit: "fill" })
      .removeAlpha()
      .raw()
      .toBuffer();
  const [drawn, published] = await Promise.all([
    probe(Buffer.from(source)),
    probe(photo),
  ]);
  let total = 0;
  for (let index = 0; index < drawn.length; index++)
    total += Math.abs(drawn[index] - published[index]);
  return total / drawn.length;
}

/** Records every showcase file in qa/assets-manifest.json, in place of the
 * entries it had. */
async function recordInManifest(directory) {
  const file = path.join(root, "qa/assets-manifest.json");
  const manifest = JSON.parse(await fs.readFile(file, "utf8"));
  const prefix = `${DEMO_ART_DIRECTORY.replace(/^public\//, "")}/`;
  const entries = [];
  for (const name of (await fs.readdir(directory)).sort()) {
    const bytes = await fs.readFile(path.join(directory, name));
    entries.push({
      referencePath: prefix + name,
      publicPath: prefix + name,
      size: bytes.length,
      sha256: createHash("sha256").update(bytes).digest("hex"),
    });
  }
  manifest.assets = [
    ...manifest.assets.filter((asset) => !asset.publicPath.startsWith(prefix)),
    ...entries,
  ].sort((a, b) =>
    a.publicPath < b.publicPath ? -1 : a.publicPath > b.publicPath ? 1 : 0,
  );
  manifest.count = manifest.assets.length;
  await fs.writeFile(file, `${JSON.stringify(manifest, null, 2)}\n`);
}

if (
  process.argv[1] &&
  import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href
) {
  const directory = path.join(root, DEMO_ART_DIRECTORY);
  await fs.mkdir(directory, { recursive: true });
  const vectors = demoArtFiles();
  const photos = demoPhotoSources();
  for (const name of await fs.readdir(directory))
    if (!(name in vectors) && !(name in photos))
      await fs.rm(path.join(directory, name));
  for (const [name, contents] of Object.entries(vectors))
    await fs.writeFile(path.join(directory, name), contents);
  for (const [name, source] of Object.entries(photos)) {
    const target = path.join(directory, name);
    // A photo that still shows its drawing is kept, so a run on another
    // platform does not rewrite every file over rasterizer rounding.
    const current = await fs.readFile(target).catch(() => null);
    if (current && (await photoDifference(source, current)) < PHOTO_TOLERANCE)
      continue;
    await fs.writeFile(target, await renderPhoto(source));
  }
  await recordInManifest(directory);
  console.log(
    `Demo artwork written to ${DEMO_ART_DIRECTORY}/ and recorded in qa/assets-manifest.json.`,
  );
}

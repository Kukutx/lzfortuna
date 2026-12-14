// Words on the carrier 404 page (547 recording), in the site's language as Refract's interface is (copy.ts):
// English by default, Chinese for zh-* profiles. The flight-deck readout is built by deckLine() and stays as
// recorded, like an instrument.

export type CarrierWords = {
  label: string;
  code: string;
  line: string;
  back: string;
  hint: string;
};

const en: CarrierWords = {
  label: "AIRCRAFT CARRIER",
  code: "404",
  line: "This page took off without you.",
  back: "BACK TO THE DECK",
  hint: "DRAG TO TURN",
};

const zh: CarrierWords = {
  label: "航空母舰",
  code: "404",
  line: "这个页面没等你就起飞了。",
  back: "回到甲板",
  hint: "拖动旋转",
};

export const carrierWords = (locale: string): CarrierWords => (/^zh\b/i.test(locale) ? zh : en);

export function deckLine(deck: number, air: number, launch: number) {
  return `deck ${deck} · air ${air} · launch ${String(launch).padStart(2, "0")}s`;
}

// readout: [deck, air, launch seconds] at frame f of the 1270-frame flight cycle (model.ts), as the recording
// shows it
export function readout(f: number): [number, number, number] {
  const air = f < 13 || f >= 409 ? 1 : 0;
  let launch: number;
  if (f < 13) launch = 6;
  else if (f < 313) launch = 5 - Math.floor((f - 13) / 60);
  else if (f < 320) launch = 22;
  else if (f < 381) launch = 21;
  else launch = 20 - Math.floor((f - 381) / 60);
  return [16 - air, air, launch];
}

import { siteLanguage } from "@/lib/site-language";
import type { MapOptions } from "./options.generated";

const copy = {
  en: {
    title: "Where we are",
    load: "Show the map",
    loadNote:
      "The map comes from OpenStreetMap, which receives your IP address when it loads.",
    always: "Always show maps",
    directions: "Directions",
    hours: "Hours",
    mapOf: "Map of {name}",
    google: "Google Maps",
    apple: "Apple Maps",
    osm: "OpenStreetMap",
    places: "Places",
  },
  it: {
    title: "Dove siamo",
    load: "Mostra la mappa",
    loadNote:
      "La mappa arriva da OpenStreetMap, che riceve il tuo indirizzo IP quando si carica.",
    always: "Mostra sempre le mappe",
    directions: "Indicazioni",
    hours: "Orari",
    mapOf: "Mappa di {name}",
    google: "Google Maps",
    apple: "Mappe di Apple",
    osm: "OpenStreetMap",
    places: "Sedi",
  },
  zh: {
    title: "我们的位置",
    load: "显示地图",
    loadNote: "地图来自 OpenStreetMap，加载时它会收到你的 IP 地址。",
    always: "始终显示地图",
    directions: "导航",
    hours: "营业时间",
    mapOf: "{name}的地图",
    google: "Google 地图",
    apple: "Apple 地图",
    osm: "OpenStreetMap",
    places: "地点",
  },
} as const;

export type MapCopy = { -readonly [Key in keyof typeof copy.en]: string };

export function mapCopy(
  locale: string,
  overrides: MapOptions["copy"] = {},
): MapCopy {
  return { ...copy[siteLanguage(locale)], ...overrides };
}

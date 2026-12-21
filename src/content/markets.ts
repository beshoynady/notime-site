/**
 * The eight markets NO TIME works in (D219), with their place on the drawn map. Dubai is the base;
 * every other market gets an arc from Dubai. Coordinates are in the map plane's 760×460 drawing,
 * at each market's city (Cairo, Riyadh, Kuwait City, Doha, Dubai, Muscat, Manama, Damascus), in the
 * same projection as the land dots (markets-land.ts); `order` is the drop-in order of the pins.
 */
import type { Localized } from "./types";

export interface Market {
  slug: string;
  name: Localized<string>;
  /** Pin position in the 760×460 plane (the city, in the projection of markets-land.ts). */
  x: number;
  y: number;
  /** Pin drop order (Dubai first). */
  order: number;
  /** The arc's control point, from Dubai to this market. Dubai has none. */
  arc?: { cx: number; cy: number };
  /**
   * Where the label stands, in drawing pixels at the desktop label size (they grow with the label):
   * its stem rises `lift` and leans `dx` sideways, and the label sits on top, to the stem's `side`.
   * Neighbours stand at different heights and sides. These values were searched against every view
   * (About 1440/1024/390, Home 1440/390, EN and AR): no label meets another label, a pin or a stem,
   * and every label stays inside the map box. Re-check them all after changing one.
   */
  label: { lift: number; dx: number; side: "left" | "center" | "right" };
  hq?: boolean;
}

const markets: Market[] = [
  { slug: "egypt", name: { en: "Egypt", ar: "مصر" }, x: 190, y: 209, order: 1, arc: { cx: 402, cy: 140 }, label: { lift: 12, dx: -10, side: "left" } },
  { slug: "saudi-arabia", name: { en: "Saudi Arabia", ar: "السعودية" }, x: 430, y: 303, order: 2, arc: { cx: 494, cy: 259 }, label: { lift: 80, dx: -44, side: "left" } },
  { slug: "kuwait", name: { en: "Kuwait", ar: "الكويت" }, x: 450, y: 221, order: 3, arc: { cx: 528, cy: 224 }, label: { lift: 90, dx: -36, side: "left" } },
  { slug: "qatar", name: { en: "Qatar", ar: "قطر" }, x: 505, y: 293, order: 4, arc: { cx: 534, cy: 276 }, label: { lift: 52, dx: -4, side: "right" } },
  { slug: "uae", name: { en: "Dubai, UAE", ar: "دبي، الإمارات" }, x: 563, y: 294, order: 0, hq: true, label: { lift: 90, dx: 44, side: "center" } },
  { slug: "oman", name: { en: "Oman", ar: "عُمان" }, x: 611, y: 322, order: 6, arc: { cx: 595, cy: 294 }, label: { lift: 14, dx: 28, side: "center" } },
  { slug: "bahrain", name: { en: "Bahrain", ar: "البحرين" }, x: 490, y: 276, order: 7, arc: { cx: 532, cy: 263 }, label: { lift: 90, dx: -12, side: "center" } },
  { slug: "syria", name: { en: "Syria", ar: "سوريا" }, x: 268, y: 146, order: 8, arc: { cx: 460, cy: 132 }, label: { lift: 26, dx: -54, side: "left" } },
];

/** All eight markets, Dubai included. */
export function listMarkets(): Market[] {
  return markets;
}

/** The base every arc starts from. */
export function headquarters(): Market {
  return markets.find((m) => m.hq)!;
}

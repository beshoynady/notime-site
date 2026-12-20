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
   * Neighbours stand at different heights and sides, so no two labels meet and all stay on the sheet.
   */
  label: { lift: number; dx: number; side: "left" | "center" | "right" };
  hq?: boolean;
}

const markets: Market[] = [
  { slug: "egypt", name: { en: "Egypt", ar: "مصر" }, x: 190, y: 209, order: 1, arc: { cx: 402, cy: 140 }, label: { lift: 28, dx: 0, side: "center" } },
  { slug: "saudi-arabia", name: { en: "Saudi Arabia", ar: "السعودية" }, x: 430, y: 303, order: 2, arc: { cx: 494, cy: 259 }, label: { lift: 16, dx: -40, side: "left" } },
  { slug: "kuwait", name: { en: "Kuwait", ar: "الكويت" }, x: 450, y: 221, order: 3, arc: { cx: 528, cy: 224 }, label: { lift: 34, dx: -36, side: "left" } },
  { slug: "qatar", name: { en: "Qatar", ar: "قطر" }, x: 505, y: 293, order: 4, arc: { cx: 534, cy: 276 }, label: { lift: 36, dx: -30, side: "left" } },
  { slug: "uae", name: { en: "Dubai, UAE", ar: "دبي، الإمارات" }, x: 563, y: 294, order: 0, hq: true, label: { lift: 34, dx: 0, side: "center" } },
  { slug: "oman", name: { en: "Oman", ar: "عُمان" }, x: 611, y: 322, order: 6, arc: { cx: 595, cy: 294 }, label: { lift: 20, dx: 34, side: "right" } },
  { slug: "bahrain", name: { en: "Bahrain", ar: "البحرين" }, x: 490, y: 276, order: 7, arc: { cx: 532, cy: 263 }, label: { lift: 76, dx: -6, side: "center" } },
  { slug: "syria", name: { en: "Syria", ar: "سوريا" }, x: 268, y: 146, order: 8, arc: { cx: 460, cy: 132 }, label: { lift: 28, dx: 0, side: "center" } },
];

/** All eight markets, Dubai included. */
export function listMarkets(): Market[] {
  return markets;
}

/** The base every arc starts from. */
export function headquarters(): Market {
  return markets.find((m) => m.hq)!;
}

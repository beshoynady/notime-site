/**
 * The nine markets NO TIME works in (D219; Jordan added in D352), with their place on the drawn
 * map. Dubai is the base; every other market gets an arc from Dubai. Coordinates are in the map
 * plane's 760×460 drawing, at each market's city (Cairo, Riyadh, Kuwait City, Doha, Dubai, Muscat,
 * Manama, Damascus, Amman), in the same projection as the land dots (markets-land.ts); `order` is
 * the drop-in order of the pins.
 */
import type { Localized } from "./types";

/** A label's stem (`lift` up, `dx` sideways, in drawing pixels) and the side the label sits on. */
export interface LabelPlace {
  lift: number;
  dx: number;
  side: "left" | "center" | "right";
}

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
   * Where the label stands, in drawing pixels of the sheet (so a placement holds at any size): its
   * stem rises `lift` and leans `dx` sideways, and the label sits on top, to the stem's `side`.
   * `phone` is the placement below 1024px, where the labels are large against the sheet. These
   * values were searched against every view (D306: 1024×768, 1366×551 and 1440×900 for the wide
   * placement; 360×640, 375×667, 390×760, 414×896 and 768×1024 for the phone one; EN and AR): no
   * label meets another label, a pin or a stem, no two stems cross, and every label stays on the
   * sheet. Re-check them all after changing one.
   */
  label: LabelPlace & { phone: LabelPlace };
  hq?: boolean;
}

const markets: Market[] = [
  {
    slug: "egypt",
    name: { en: "Egypt", ar: "مصر" },
    x: 190,
    y: 209,
    order: 1,
    arc: { cx: 402, cy: 140 },
    label: { lift: 16, dx: -36, side: "left", phone: { lift: 12, dx: -46, side: "left" } },
  },
  {
    slug: "saudi-arabia",
    name: { en: "Saudi Arabia", ar: "السعودية" },
    x: 430,
    y: 303,
    order: 2,
    arc: { cx: 494, cy: 259 },
    label: { lift: 20, dx: -38, side: "left", phone: { lift: 12, dx: -122, side: "center" } },
  },
  {
    slug: "kuwait",
    name: { en: "Kuwait", ar: "الكويت" },
    x: 450,
    y: 221,
    order: 3,
    arc: { cx: 528, cy: 224 },
    label: { lift: 56, dx: -114, side: "left", phone: { lift: 96, dx: -10, side: "left" } },
  },
  {
    slug: "qatar",
    name: { en: "Qatar", ar: "قطر" },
    x: 505,
    y: 293,
    order: 4,
    arc: { cx: 534, cy: 276 },
    label: { lift: 40, dx: -12, side: "right", phone: { lift: 52, dx: 10, side: "center" } },
  },
  {
    slug: "uae",
    name: { en: "Dubai, UAE", ar: "دبي، الإمارات" },
    x: 563,
    y: 294,
    order: 0,
    hq: true,
    label: { lift: 110, dx: 44, side: "center", phone: { lift: 122, dx: 86, side: "left" } },
  },
  {
    slug: "oman",
    name: { en: "Oman", ar: "عُمان" },
    x: 611,
    y: 322,
    order: 6,
    arc: { cx: 595, cy: 294 },
    label: { lift: 40, dx: 52, side: "center", phone: { lift: 12, dx: 114, side: "left" } },
  },
  {
    slug: "bahrain",
    name: { en: "Bahrain", ar: "البحرين" },
    x: 490,
    y: 276,
    order: 7,
    arc: { cx: 532, cy: 263 },
    label: { lift: 98, dx: -54, side: "center", phone: { lift: 64, dx: -78, side: "left" } },
  },
  {
    slug: "syria",
    name: { en: "Syria", ar: "سوريا" },
    x: 268,
    y: 146,
    order: 8,
    arc: { cx: 460, cy: 132 },
    label: { lift: 104, dx: -56, side: "center", phone: { lift: 104, dx: -8, side: "left" } },
  },
  {
    slug: "jordan",
    name: { en: "Jordan", ar: "الأردن" },
    x: 262,
    y: 175,
    order: 9,
    arc: { cx: 430, cy: 160 },
    label: { lift: 48, dx: -60, side: "left", phone: { lift: 48, dx: -36, side: "left" } },
  },
];

/** All nine markets, Dubai included. */
export function listMarkets(): Market[] {
  return markets;
}

/** The base every arc starts from. */
export function headquarters(): Market {
  return markets.find((m) => m.hq)!;
}

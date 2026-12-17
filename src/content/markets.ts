/**
 * The eight markets NO TIME works in (D219), with their place on the drawn map. Dubai is the base;
 * every other market gets an arc from Dubai. Coordinates are in the map plane's 760×460 drawing,
 * taken from the prototype; `order` is the drop-in order of the pins.
 */
import type { Localized } from "./types";

export interface Market {
  slug: string;
  name: Localized<string>;
  /** Pin position in the 760×460 plane. */
  x: number;
  y: number;
  /** Pin drop order (Dubai first). */
  order: number;
  /** The arc's control point, from Dubai to this market. Dubai has none. */
  arc?: { cx: number; cy: number; order: number };
  hq?: boolean;
}

const markets: Market[] = [
  { slug: "egypt", name: { en: "Egypt", ar: "مصر" }, x: 80, y: 175, order: 1, arc: { cx: 335, cy: 85, order: 0 } },
  { slug: "saudi-arabia", name: { en: "Saudi Arabia", ar: "السعودية" }, x: 320, y: 265, order: 2, arc: { cx: 455, cy: 158, order: 1 } },
  { slug: "kuwait", name: { en: "Kuwait", ar: "الكويت" }, x: 350, y: 70, order: 3, arc: { cx: 470, cy: -20, order: 2 } },
  { slug: "qatar", name: { en: "Qatar", ar: "قطر" }, x: 470, y: 168, order: 4, arc: { cx: 530, cy: 78, order: 3 } },
  { slug: "uae", name: { en: "Dubai, UAE", ar: "دبي، الإمارات" }, x: 590, y: 248, order: 0, hq: true },
  { slug: "oman", name: { en: "Oman", ar: "عُمان" }, x: 655, y: 340, order: 6, arc: { cx: 622.5, cy: 158, order: 5 } },
  { slug: "bahrain", name: { en: "Bahrain", ar: "البحرين" }, x: 400, y: 124, order: 7, arc: { cx: 495, cy: 34, order: 6 } },
  { slug: "syria", name: { en: "Syria", ar: "سوريا" }, x: 196, y: 40, order: 8, arc: { cx: 393, cy: -50, order: 7 } },
];

/** All eight markets, Dubai included. */
export function listMarkets(): Market[] {
  return markets;
}

/** The base every arc starts from. */
export function headquarters(): Market {
  return markets.find((m) => m.hq)!;
}

import type { Locale } from "./locale";

/** Roman numerals from the largest value down, with the subtractive pairs (IV, IX, …). */
const ROMAN: readonly [number, string][] = [
  [1000, "M"],
  [900, "CM"],
  [500, "D"],
  [400, "CD"],
  [100, "C"],
  [90, "XC"],
  [50, "L"],
  [40, "XL"],
  [10, "X"],
  [9, "IX"],
  [5, "V"],
  [4, "IV"],
  [1, "I"],
];

/** Writes a positive whole number in Roman numerals. */
function toRoman(n: number): string {
  let rest = n;
  let out = "";
  for (const [value, letters] of ROMAN) {
    while (rest >= value) {
      out += letters;
      rest -= value;
    }
  }
  return out;
}

/**
 * The number over a specialty page's service (its 0-based place in the list), as its board writes
 * it: Roman, or two Latin digits in Arabic where the page asks for them (only Events does, D286).
 */
export function serviceNumeral(index: number, locale: Locale, arabicDigits = false): string {
  const n = index + 1;
  return locale === "ar" && arabicDigits ? String(n).padStart(2, "0") : toRoman(n);
}

/** One short-number writer per language, made once: Arabic keeps the site's Latin digits. */
const COMPACT: Record<Locale, Intl.NumberFormat> = {
  en: new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 }),
  ar: new Intl.NumberFormat("ar-u-nu-latn", { notation: "compact", maximumFractionDigits: 1 }),
};

/** An example count written short, as each language does: 1.2M in English, «1.2 مليون» in Arabic. */
export function compactCount(n: number, locale: Locale): string {
  return COMPACT[locale].format(n);
}

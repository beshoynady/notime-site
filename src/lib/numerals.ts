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
 * The number over a specialty page's service (its 0-based place in the list): Roman in English,
 * two Latin digits in Arabic, as the prototype writes them (D74).
 */
export function serviceNumeral(index: number, locale: Locale): string {
  const n = index + 1;
  return locale === "ar" ? String(n).padStart(2, "0") : toRoman(n);
}

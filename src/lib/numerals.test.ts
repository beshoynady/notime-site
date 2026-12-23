import { describe, expect, it } from "vitest";
import { compactCount, serviceNumeral } from "./numerals";

describe("serviceNumeral", () => {
  it("counts in Roman numerals in English", () => {
    expect([0, 1, 2, 3, 4, 5].map((i) => serviceNumeral(i, "en"))).toEqual(["I", "II", "III", "IV", "V", "VI"]);
  });

  it("counts 01 to 06 in Arabic where the page asks for digits (D286)", () => {
    expect([0, 1, 2, 3, 4, 5].map((i) => serviceNumeral(i, "ar", true))).toEqual(["01", "02", "03", "04", "05", "06"]);
  });

  it("keeps going past six", () => {
    expect(serviceNumeral(8, "en")).toBe("IX");
    expect(serviceNumeral(9, "ar", true)).toBe("10");
  });

  it("keeps Roman in Arabic on the other pages", () => {
    expect([0, 1, 4].map((i) => serviceNumeral(i, "ar"))).toEqual(["I", "II", "V"]);
  });
});

describe("compactCount", () => {
  it("writes example numbers short, as English does", () => {
    expect([128, 48_600, 86_000, 1_200_000].map((n) => compactCount(n, "en"))).toEqual(["128", "48.6K", "86K", "1.2M"]);
  });

  it("writes them as Arabic does, with Latin digits (the site's own) and a no-break space before the word", () => {
    expect([128, 48_600, 1_200_000].map((n) => compactCount(n, "ar"))).toEqual(["128", "48.6\u00a0ألف", "1.2\u00a0مليون"]);
  });
});

import { describe, expect, it } from "vitest";
import { serviceNumeral } from "./numerals";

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

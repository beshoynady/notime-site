import { describe, expect, it } from "vitest";
import { localeDir, otherLocale, specialtyFromPath } from "./locale";

describe("locale helpers", () => {
  it("gives the reading direction", () => {
    expect(localeDir("ar")).toBe("rtl");
    expect(localeDir("en")).toBe("ltr");
  });

  it("gives the other locale for the switch", () => {
    expect(otherLocale("ar")).toBe("en");
    expect(otherLocale("en")).toBe("ar");
  });

  it("reads the specialty slug from a path without the locale", () => {
    expect(specialtyFromPath("/services/events-hospitality")).toBe("events-hospitality");
    expect(specialtyFromPath("/services/production-print-gifts/")).toBe("production-print-gifts");
    expect(specialtyFromPath("/about")).toBeNull();
    expect(specialtyFromPath("/services")).toBeNull();
    // Only a known specialty counts.
    expect(specialtyFromPath("/services/print-gifts")).toBeNull();
    expect(specialtyFromPath("/services/constructor")).toBeNull();
  });
});

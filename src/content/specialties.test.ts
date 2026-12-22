import { describe, expect, it } from "vitest";
import { getSpecialty, listSpecialties, serviceCount, specialtyFromPath, specialtyHref } from "./specialties";

describe("specialties", () => {
  it("has the six canvas specialties with unique slugs", () => {
    const slugs = listSpecialties().map((s) => s.slug);
    expect(slugs).toHaveLength(6);
    expect(new Set(slugs).size).toBe(6);
  });

  it("counts 35 services, as the mega menu says", () => {
    expect(serviceCount()).toBe(35);
  });

  it("has unique anchors inside each specialty", () => {
    for (const s of listSpecialties()) {
      const anchors = s.services.map((x) => x.anchor);
      expect(new Set(anchors).size).toBe(anchors.length);
    }
  });

  it("finds by slug and builds the page path", () => {
    expect(getSpecialty("pr-influencers")?.name.en).toBe("PR & Influencers");
    expect(getSpecialty("products")).toBeUndefined();
    expect(specialtyHref("marketing-brand", "social")).toBe("/services/marketing-brand#social");
  });

  it("reads the specialty from a path without the locale", () => {
    expect(specialtyFromPath("/services/events-hospitality")).toBe("events-hospitality");
    expect(specialtyFromPath("/services/production-print-gifts/")).toBe("production-print-gifts");
    expect(specialtyFromPath("/about")).toBeNull();
    expect(specialtyFromPath("/services")).toBeNull();
    // Only a known specialty counts.
    expect(specialtyFromPath("/services/print-gifts")).toBeNull();
    expect(specialtyFromPath("/services/constructor")).toBeNull();
  });
});

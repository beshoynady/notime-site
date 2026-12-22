import { describe, expect, it } from "vitest";
import { currentNavItem } from "./nav";

describe("currentNavItem", () => {
  it("puts every specialty page on Services", () => {
    expect(currentNavItem("/services/marketing-brand")).toBe(0);
    expect(currentNavItem("/services/events-hospitality")).toBe(0);
  });

  it("finds the company pages after Services", () => {
    expect(currentNavItem("/work")).toBe(1);
    expect(currentNavItem("/about")).toBe(2);
    expect(currentNavItem("/contact")).toBe(3);
  });

  it("is null on Home and on pages the nav doesn't list", () => {
    expect(currentNavItem("/")).toBeNull();
    expect(currentNavItem("/servicesx")).toBeNull();
  });
});

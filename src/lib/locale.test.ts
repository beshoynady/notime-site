import { describe, expect, it } from "vitest";
import { localeDir, otherLocale } from "./locale";

describe("locale helpers", () => {
  it("gives the reading direction", () => {
    expect(localeDir("ar")).toBe("rtl");
    expect(localeDir("en")).toBe("ltr");
  });

  it("gives the other locale for the switch", () => {
    expect(otherLocale("ar")).toBe("en");
    expect(otherLocale("en")).toBe("ar");
  });
});

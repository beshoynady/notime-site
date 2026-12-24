import { describe, expect, it } from "vitest";
import { pageAlternates, pageUrl } from "./page-urls";

describe("page addresses", () => {
  it("puts the locale first, with no closing slash on Home", () => {
    expect(pageUrl("ar", "/")).toBe("https://notimehub.com/ar");
    expect(pageUrl("en", "/services/marketing-brand")).toBe("https://notimehub.com/en/services/marketing-brand");
  });

  it("names the page itself and both languages", () => {
    expect(pageAlternates("ar", "/about")).toEqual({
      canonical: "https://notimehub.com/ar/about",
      languages: { en: "https://notimehub.com/en/about", ar: "https://notimehub.com/ar/about" },
    });
  });
});

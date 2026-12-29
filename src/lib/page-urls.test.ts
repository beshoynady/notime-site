import { describe, expect, it } from "vitest";
import { pageAlternates, pageMetadata, pageUrl } from "./page-urls";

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

  it("gives a shared link the page's own title, description and address", () => {
    const meta = pageMetadata("ar", "/work", "أعمالنا · NO TIME Creative House", "وصف");
    expect(meta.openGraph).toMatchObject({ url: "https://notimehub.com/ar/work", title: "أعمالنا · NO TIME Creative House", description: "وصف", locale: "ar_AE" });
    expect(meta.twitter).toMatchObject({ card: "summary_large_image", title: "أعمالنا · NO TIME Creative House" });
  });
});

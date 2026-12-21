import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { getSpecialty } from "./specialties";
import { getSpecialtyPage, listSpecialtyPages, quoteHref, type SpecialtyPage } from "./specialty-pages";

/** Every string a page holds, walked through its nested fields, with its path. */
function strings(value: unknown, at = ""): [string, string][] {
  if (typeof value === "string") return [[at, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${at}[${i}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => strings(v, at ? `${at}.${k}` : k));
  return [];
}

/** The public files a page points at (photos, posters, videos). */
function mediaPaths(page: SpecialtyPage): string[] {
  return strings(page)
    .map(([, v]) => v)
    .filter((v) => /^\/(images|video)\//.test(v));
}

describe("specialty pages", () => {
  const pages = listSpecialtyPages();

  it("has the Events page, and only built pages", () => {
    expect(pages.map((p) => p.slug)).toEqual(["events-hospitality"]);
    expect(getSpecialtyPage("events-hospitality")?.slug).toBe("events-hospitality");
    expect(getSpecialtyPage("marketing-brand")).toBeUndefined();
    expect(getSpecialtyPage("nope")).toBeUndefined();
  });

  it("tells the story of every service, in the menu's order and anchors", () => {
    for (const page of pages) {
      const anchors = getSpecialty(page.slug)!.services.map((s) => s.anchor);
      expect(page.services.stories.map((s) => s.anchor)).toEqual(anchors);
    }
  });

  it("has the same number of points in both languages", () => {
    for (const page of pages) for (const story of page.services.stories) expect(story.points.en.length).toBe(story.points.ar.length);
  });

  it("has no empty text in either language", () => {
    for (const page of pages) expect(strings(page).filter(([, v]) => !v.trim())).toEqual([]);
  });

  it("names eight markets, not six (D219)", () => {
    for (const page of pages) expect(strings(page).filter(([, v]) => /six markets|ستة أسواق/i.test(v))).toEqual([]);
  });

  it("points only at files that exist in public/", () => {
    for (const page of pages) {
      const missing = mediaPaths(page).filter((p) => !existsSync(path.join(process.cwd(), "public", p)));
      expect(missing).toEqual([]);
    }
  });

  it("shows only real photos (work/) or mood imagery (ai/), never stock, in the services", () => {
    for (const page of pages) {
      const frames = strings(page.services)
        .map(([, v]) => v)
        .filter((v) => /^\/(images|video)\//.test(v));
      expect(frames.filter((p) => !/^\/(images|video)\/(work|ai)\//.test(p))).toEqual([]);
    }
  });

  it("links the quote buttons with the specialty preselected (D222)", () => {
    expect(quoteHref("events-hospitality")).toBe("/contact?need=events-hospitality");
  });
});

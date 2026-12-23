import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import ar from "@/messages/ar";
import en from "@/messages/en";
import { getSpecialty } from "../specialties";
import { getSpecialtyCopy, getSpecialtyPage, listSpecialtyPages, SCENE_KEYS, SCREEN_KEYS } from ".";

/** Every string a value holds, walked through its nested fields, with its path. */
function strings(value: unknown, at = ""): [string, string][] {
  if (typeof value === "string") return [[at, value]];
  if (Array.isArray(value)) return value.flatMap((v, i) => strings(v, `${at}[${i}]`));
  if (value && typeof value === "object") return Object.entries(value).flatMap(([k, v]) => strings(v, at ? `${at}.${k}` : k));
  return [];
}

/** The public files a value points at (photos, posters, videos). */
function mediaPaths(value: unknown): string[] {
  return strings(value)
    .map(([, v]) => v)
    .filter((v) => /^\/(images|video)\//.test(v));
}

/** The keys of an object, sorted, so the checks below don't depend on the order files list them in. */
const keysOf = (value: object = {}) => Object.keys(value).sort();

/** The words a kind needs, from SCREEN_KEYS or SCENE_KEYS (none for a kind not drawn). */
const wordsFor = (lists: Partial<Record<string, readonly string[]>>, kind: string) => [...(lists[kind] ?? [])].sort();

describe("specialty pages", () => {
  const pages = listSpecialtyPages();

  it("has the built pages only: Events, Marketing, Websites & Apps, Visual Production, and PR & Influencers", () => {
    expect(pages.map((p) => p.slug)).toEqual(["events-hospitality", "marketing-brand", "software-digital", "creative-production", "pr-influencers"]);
    expect(getSpecialtyPage("pr-influencers")?.slug).toBe("pr-influencers");
    expect(getSpecialtyPage("production-print-gifts")).toBeUndefined();
    expect(getSpecialtyPage("nope")).toBeUndefined();
  });

  it("has a route for every built page, and none for another slug (so it is a 404)", () => {
    const routes = readdirSync(path.join(process.cwd(), "src/app/[locale]/services"), { withFileTypes: true }).filter((entry) => entry.isDirectory());
    expect(routes.map((entry) => entry.name).sort()).toEqual(pages.map((p) => p.slug).sort());
  });

  it("tells the story of every service, in the menu's order and anchors", () => {
    for (const page of pages) {
      const anchors = getSpecialty(page.slug)!.services.map((s) => s.anchor);
      expect(page.stories.map((s) => s.anchor)).toEqual(anchors);
    }
  });

  it("has copy in both languages for every built page: each story, and each photo's caption", () => {
    // The messages test checks the texts themselves, and that both languages have the same keys.
    for (const messages of [en, ar]) expect(keysOf(messages.specialtyPages as object)).toEqual(pages.map((p) => p.slug).sort());
    for (const page of pages) {
      for (const copy of [en, ar].map((messages) => getSpecialtyCopy(messages, page.slug))) {
        expect(keysOf(copy.services.stories)).toEqual(page.stories.map((s) => s.anchor).sort());
        for (const story of page.stories) {
          const keys = strings(story.visual)
            .filter(([at]) => /(^|\.)caption$/.test(at))
            .map(([, key]) => key)
            .sort();
          expect(keysOf(copy.services.stories[story.anchor].captions)).toEqual(keys);
        }
      }
    }
  });

  it("has the words of every drawn scene and screen, in both languages", () => {
    for (const page of pages) {
      for (const copy of [en, ar].map((messages) => getSpecialtyCopy(messages, page.slug))) {
        expect(keysOf(copy.hero.scene)).toEqual(wordsFor(SCENE_KEYS, page.film.kind));
        for (const story of page.stories) {
          expect(keysOf(copy.services.stories[story.anchor].screen)).toEqual(wordsFor(SCREEN_KEYS, story.visual.kind));
        }
      }
    }
  });

  it("points only at files that exist in public/", () => {
    for (const page of pages) {
      const missing = mediaPaths(page).filter((p) => !existsSync(path.join(process.cwd(), "public", p)));
      expect(missing).toEqual([]);
    }
  });

  it("shows only real work or mood imagery (ai/), and stock only inside a drawn screen marked Example", () => {
    // Real work: photos in work/ and the reels (Home shows the same). Stock: the small photos inside
    // the drawn screens that say "Example" (the calendar's posts, the example sites, apps and store),
    // from the page's own stock folder. Websites & Apps' scene shows the same example site (OQ 60).
    const allowed = /^\/(images\/(work|ai)\/|video\/(ai\/|reel-|showreel\.|up-stand\.))/;
    const drawnExamples = ["calendar", "site", "app", "shop", "ux", "code-screen"];
    for (const page of pages) {
      const stock = (value: { kind: string }) => (drawnExamples.includes(value.kind) ? mediaPaths(value).filter((p) => p.startsWith(`/images/stock/${page.slug}/`)) : []);
      for (const value of [page.film, ...page.stories.map((s) => s.visual)]) {
        expect(mediaPaths(value).filter((p) => !allowed.test(p) && !stock(value).includes(p))).toEqual([]);
      }
    }
  });

  it("draws Marketing's social page from mood imagery only, never from real client work", () => {
    const film = getSpecialtyPage("marketing-brand")!.film;
    expect(film.kind).toBe("social-page");
    const paths = mediaPaths(film);
    expect(paths.length).toBeGreaterThan(9);
    for (const p of paths) expect(p).toMatch(/^\/images\/ai\//);
  });

  it("shows only NO TIME's real films under Visual Production's \"Our work\" (no AI picture, D106)", () => {
    const reels = listSpecialtyPages().flatMap((p) => p.stories.map((s) => s.visual).filter((v) => v.kind === "showreel"));
    expect(reels).toHaveLength(1);
    for (const path of mediaPaths(reels)) expect(path).toMatch(/^\/(video\/[a-z-]+\.webm|images\/work\/[a-z-]+\.webp)$/);
  });
});

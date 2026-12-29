import { readdirSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import ar, { files as arFiles } from "./ar";
import en, { files as enFiles } from "./en";
import { joinMessages, type MessageTree } from "./join";

/** Flattens nested messages into "a.b.c" keys (a list's items as "a.0", "a.1"), so files and locales can be compared. */
function flatten(tree: unknown, prefix = ""): Record<string, string> {
  if (typeof tree !== "object" || tree === null) return { [prefix]: String(tree) };
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(tree)) Object.assign(out, flatten(v, prefix ? `${prefix}.${k}` : k));
  return out;
}

/** The JSON files in one language's folder, by their path in it ("home.json", "specialties/shared.json"). */
function jsonFilesIn(locale: string): string[] {
  return readdirSync(path.join(__dirname, locale), { recursive: true, encoding: "utf8" })
    .filter((file) => file.endsWith(".json"))
    .map((file) => file.replaceAll("\\", "/"))
    .sort();
}

const EN = flatten(en);
const AR = flatten(ar);

describe("messages", () => {
  it("has the same files in both languages, and each index joins all of its folder's files", () => {
    expect(jsonFilesIn("ar")).toEqual(jsonFilesIn("en"));
    expect(Object.keys(enFiles).sort()).toEqual(jsonFilesIn("en"));
    expect(Object.keys(arFiles).sort()).toEqual(jsonFilesIn("ar"));
  });

  it("has the same keys and list lengths in each file, in both languages", () => {
    for (const file of Object.keys(enFiles) as (keyof typeof enFiles)[]) {
      expect(Object.keys(flatten(arFiles[file])), file).toEqual(Object.keys(flatten(enFiles[file])));
    }
  });

  it("has no empty strings", () => {
    const empty = [...Object.entries(EN), ...Object.entries(AR)].filter(([, v]) => !v.trim()).map(([k]) => k);
    expect(empty).toEqual([]);
  });

  it("names nine markets, not six or eight (D219, D352)", () => {
    const six = [...Object.values(EN), ...Object.values(AR)].filter((v) => /(six|eight) markets|(ستة|ثمانية) أسواق/i.test(v));
    expect(six).toEqual([]);
  });
});

describe("joinMessages", () => {
  const home: MessageTree = { home: { hero: { title: "Hi" } } };

  it("joins files that share a group but not a key", () => {
    const joined = joinMessages({ "home.json": home, "about.json": { home: { about: { title: "Us" } }, aboutPage: { x: "y" } } });
    expect(joined).toEqual({ home: { hero: { title: "Hi" }, about: { title: "Us" } }, aboutPage: { x: "y" } });
  });

  it("refuses a key that two files set, naming both", () => {
    expect(() => joinMessages({ "home.json": home, "other.json": { home: { hero: { title: "Again" } } } })).toThrow(/"home\.hero\.title" is in both home\.json and other\.json/);
    expect(() => joinMessages({ "home.json": home, "other.json": { home: { hero: "A string" } } })).toThrow(/"home\.hero" is in both/);
  });
});

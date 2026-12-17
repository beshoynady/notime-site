import { describe, expect, it } from "vitest";
import ar from "./ar.json";
import en from "./en.json";

type Tree = { [key: string]: string | Tree };

/** Flattens nested messages into "a.b.c" keys so the two locales can be compared. */
function flatten(tree: Tree, prefix = ""): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(tree)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (typeof v === "string") out[key] = v;
    else Object.assign(out, flatten(v, key));
  }
  return out;
}

const EN = flatten(en as Tree);
const AR = flatten(ar as Tree);

describe("messages", () => {
  it("en and ar have the same keys", () => {
    expect(Object.keys(AR).sort()).toEqual(Object.keys(EN).sort());
  });

  it("has no empty strings", () => {
    const empty = [...Object.entries(EN), ...Object.entries(AR)].filter(([, v]) => !v.trim()).map(([k]) => k);
    expect(empty).toEqual([]);
  });

  it("names eight markets, not six (D219)", () => {
    const six = [...Object.values(EN), ...Object.values(AR)].filter((v) => /six markets|ستة أسواق/i.test(v));
    expect(six).toEqual([]);
  });
});

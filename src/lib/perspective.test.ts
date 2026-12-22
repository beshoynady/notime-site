import { describe, expect, it } from "vitest";
import { onQuad, type Quad } from "./perspective";

// A screen seen at an angle: its top and bottom edges slope differently, so no affine map fits it.
const SCREEN: Quad = [
  [923, 387],
  [1200, 404],
  [1158, 683],
  [886, 641],
];

/** Where the flat point (x, y) lands, read back from the SVG matrix placed there. */
const origin = (m: string) => m.match(/-?[\d.]+/g)!.slice(4).map(Number);

describe("onQuad", () => {
  const place = onQuad(SCREEN, 300, 250);

  it("puts the flat drawing's corners on the quad's corners", () => {
    expect(origin(place(0, 0))).toEqual([923, 387]);
    expect(origin(place(300, 0))).toEqual([1200, 404]);
    expect(origin(place(300, 250))).toEqual([1158, 683]);
    expect(origin(place(0, 250))).toEqual([886, 641]);
  });

  it("follows the perspective inside: the middle lands where the diagonals cross", () => {
    // The diagonals TL–BR and TR–BL cross at the projected centre.
    const [x, y] = origin(place(150, 125));
    const cross = (t: number) => [923 + t * (1158 - 923), 387 + t * (683 - 387)];
    const s = ((x - 923) / (1158 - 923) + (y - 387) / (683 - 387)) / 2;
    const [cx, cy] = cross(s);
    expect(Math.abs(x - cx)).toBeLessThan(0.1);
    expect(Math.abs(y - cy)).toBeLessThan(0.1);
    // ...and that point is on the other diagonal too.
    const t = (x - 1200) / (886 - 1200);
    expect(Math.abs(404 + t * (641 - 404) - y)).toBeLessThan(0.1);
  });

  it("gives a local matrix whose axes follow the quad's edges", () => {
    const [a, b, c, d] = place(0, 0).match(/-?[\d.]+/g)!.map(Number);
    // At the top-left corner, x runs along the top edge and y down the left edge.
    expect(Math.sign(a)).toBe(1);
    expect(b / a).toBeCloseTo((404 - 387) / (1200 - 923), 1);
    expect(Math.sign(d)).toBe(1);
    expect(c / d).toBeCloseTo((886 - 923) / (641 - 387), 1);
  });

  it("writes a plain SVG matrix", () => {
    expect(place(10, 20)).toMatch(/^matrix\((-?[\d.]+ ){5}-?[\d.]+\)$/);
  });
});

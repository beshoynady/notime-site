import { describe, expect, it } from "vitest";
import { onQuad, type Quad } from "./perspective";

// A screen seen at an angle: its top and bottom edges slope differently, so no affine map fits it.
const SCREEN: Quad = [
  [923, 387],
  [1200, 404],
  [1158, 683],
  [886, 641],
];

/** The numbers of an SVG `matrix()`. */
const numbers = (m: string) => m.match(/-?[\d.]+/g)!.map(Number);

/** How far (x, y) is from the line through p and q. */
const offLine = ([x, y]: readonly number[], [px, py]: readonly number[], [qx, qy]: readonly number[]) =>
  Math.abs((qx - px) * (py - y) - (px - x) * (qy - py)) / Math.hypot(qx - px, qy - py);

describe("onQuad", () => {
  const { point, matrix } = onQuad(SCREEN, 300, 250);

  it("puts the flat drawing's corners on the quad's corners", () => {
    expect([point(0, 0), point(300, 0), point(300, 250), point(0, 250)]).toEqual(SCREEN);
  });

  it("follows the perspective inside: the middle lands where the diagonals cross", () => {
    const middle = point(150, 125);
    expect(offLine(middle, SCREEN[0], SCREEN[2])).toBeLessThan(0.05);
    expect(offLine(middle, SCREEN[1], SCREEN[3])).toBeLessThan(0.05);
  });

  it("places a part with a matrix whose origin is the point", () => {
    expect(numbers(matrix(120, 80)).slice(4)).toEqual(point(120, 80).map((n) => +n.toFixed(2)));
  });

  it("gives a local matrix whose axes follow the quad's edges", () => {
    const [a, b, c, d] = numbers(matrix(0, 0));
    // At the top-left corner, x runs along the top edge and y down the left edge.
    expect(Math.sign(a)).toBe(1);
    expect(b / a).toBeCloseTo((404 - 387) / (1200 - 923), 1);
    expect(Math.sign(d)).toBe(1);
    expect(c / d).toBeCloseTo((886 - 923) / (641 - 387), 1);
  });

  it("writes a plain SVG matrix", () => {
    expect(matrix(10, 20)).toMatch(/^matrix\((-?[\d.]+ ){5}-?[\d.]+\)$/);
  });
});

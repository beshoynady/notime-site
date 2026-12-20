import { describe, expect, it } from "vitest";
import { quadraticLength } from "./arc-length";

describe("quadraticLength", () => {
  it("measures a straight curve as its chord", () => {
    expect(quadraticLength({ x: 0, y: 0 }, { x: 5, y: 0 }, { x: 10, y: 0 })).toBeCloseTo(10, 3);
  });

  it("is the same in both directions", () => {
    const a = { x: 590, y: 248 };
    const c = { x: 335, y: 85 };
    const b = { x: 80, y: 175 };
    expect(quadraticLength(a, c, b)).toBeCloseTo(quadraticLength(b, c, a), 6);
  });

  it("lies between the chord and the control polygon", () => {
    const length = quadraticLength({ x: 0, y: 0 }, { x: 0, y: 10 }, { x: 10, y: 10 });
    expect(length).toBeGreaterThan(Math.hypot(10, 10));
    expect(length).toBeLessThan(20);
    // Closed form for this curve: about 16.2323.
    expect(length).toBeCloseTo(16.2323, 3);
  });
});

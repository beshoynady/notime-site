import { describe, expect, it } from "vitest";
import { RING_SECONDS, ringPlace, ringSize, ringStep, shortestTurn, turnToFront } from "./photo-ring";

const board = ringSize(1440, 690);

describe("ringSize", () => {
  it("is the drawing's ring on the 1440 board", () => {
    expect(board.rx).toBeCloseTo(597.6);
    expect(board.ry).toBe(224);
    expect(board.scale).toBe(1);
  });

  it("shrinks with a short screen, and is small on phones", () => {
    expect(ringSize(1366, 440).ry).toBeLessThan(150);
    expect(ringSize(390, 760)).toEqual({ rx: 390 * 0.37, ry: 88, scale: 0.56 });
  });
});

describe("ringPlace", () => {
  it("puts the first photo at the front, over the headline, facing the visitor", () => {
    const place = ringPlace(0, 14, 0, board);
    expect(place.x).toBeCloseTo(0);
    expect(place.y).toBeCloseTo(224);
    expect(place.flip).toBeCloseTo(0);
    expect(place.z).toBeGreaterThan(100);
  });

  it("puts the opposite photo at the back: smaller, behind the headline, showing its other side", () => {
    const place = ringPlace(7, 14, 0, board);
    expect(place.y).toBeCloseTo(-224);
    expect(place.flip).toBeCloseTo(Math.PI);
    expect(place.scale).toBeLessThan(0.6);
    expect(place.z).toBeLessThan(100);
  });

  it("starts gathered in the middle and opens out", () => {
    expect(ringPlace(3, 14, 0, board, 0).x).toBe(0);
    expect(ringPlace(3, 14, 0, board, 1).x).toBeGreaterThan(500);
  });
});

describe("turning", () => {
  it("makes one full turn in RING_SECONDS once open", () => {
    expect(ringStep(RING_SECONDS, 1)).toBeCloseTo(Math.PI * 2);
  });

  it("brings a chosen photo to the front, the short way round", () => {
    const turn = turnToFront(5, 14);
    expect(ringPlace(5, 14, turn, board).x).toBeCloseTo(0);
    expect(shortestTurn(0.1, Math.PI * 2 - 0.1)).toBeCloseTo(-0.2);
  });
});

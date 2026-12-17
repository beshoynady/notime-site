import { describe, expect, it } from "vitest";
import { nextHeaderHidden } from "./header-hide";

const opts = { headerH: 80, delta: 8 };

describe("nextHeaderHidden", () => {
  it("always shows near the top", () => {
    expect(nextHeaderHidden({ y: 400, hidden: true }, 40, opts)).toBe(false);
  });

  it("hides on a move down bigger than delta", () => {
    expect(nextHeaderHidden({ y: 200, hidden: false }, 220, opts)).toBe(true);
  });

  it("shows on a move up bigger than delta", () => {
    expect(nextHeaderHidden({ y: 400, hidden: true }, 380, opts)).toBe(false);
  });

  it("keeps its state for small moves", () => {
    expect(nextHeaderHidden({ y: 400, hidden: true }, 404, opts)).toBe(true);
    expect(nextHeaderHidden({ y: 400, hidden: false }, 396, opts)).toBe(false);
  });
});

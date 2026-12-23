import { describe, expect, it } from "vitest";
import { advanceClock, chooseService, HERO_MAX_STEP, HERO_TURN, sandStep, startClock, startSand, togglePause } from "./hero-clock";

const COUNT = 6;

/** Runs the clock and the sand together for `ms`, in frames of `frame` ms. */
function run(clock = startClock(), sand = startSand(), ms = 0, frame = 33) {
  for (let done = 0; done < ms; done += frame) {
    clock = advanceClock(clock, frame, COUNT);
    sand = sandStep(sand, clock, frame, false);
  }
  return { clock, sand };
}

describe("advanceClock", () => {
  it("shows each service for one turn and comes back to the first after a full loop", () => {
    let clock = startClock();
    const seen: number[] = [];
    for (let ms = 0; ms < HERO_TURN * COUNT; ms += 50) {
      clock = advanceClock(clock, 50, COUNT);
      if (seen.at(-1) !== clock.k) seen.push(clock.k);
    }
    expect(seen).toEqual([0, 1, 2, 3, 4, 5, 0]);
    expect(clock.t).toBeLessThan(HERO_TURN);
  });

  it("caps one step, so a hidden tab or a slow frame never skips a service", () => {
    const clock = advanceClock(startClock(), 60_000, COUNT);
    expect(clock).toEqual({ k: 0, t: HERO_MAX_STEP, paused: false });
  });

  it("holds still while paused", () => {
    const paused = togglePause(advanceClock(startClock(), 200, COUNT));
    expect(advanceClock(paused, HERO_TURN * 3, COUNT)).toBe(paused);
  });
});

describe("chooseService", () => {
  it("starts the chosen service's turn afresh, and the last choice wins", () => {
    let clock = advanceClock(startClock(), 3000, COUNT);
    clock = chooseService(clock, 2);
    clock = chooseService(clock, 4);
    expect(clock).toEqual({ k: 4, t: 0, paused: false });
  });

  it("keeps a paused clock paused", () => {
    expect(chooseService(togglePause(startClock()), 3)).toEqual({ k: 3, t: 0, paused: true });
  });
});

describe("sandStep", () => {
  it("builds the drawing by 1.5s, plays the moving part, and lets it fall after 4.8s", () => {
    expect(run(undefined, undefined, 1500).sand).toMatchObject({ shown: 0, build: 1 });
    expect(run(undefined, undefined, 3600).sand).toMatchObject({ build: 1, move: 2, fall: 0 });
    expect(run(undefined, undefined, 5400).sand.fall).toBeGreaterThan(0.8);
  });

  it("drops the old drawing in under half a second when a service is chosen", () => {
    let { clock, sand } = run(undefined, undefined, 2000);
    clock = chooseService(clock, 3);
    ({ sand } = run(clock, sand, 400));
    expect(sand.shown).toBe(0);
    ({ sand } = run(clock, sand, 100));
    expect(sand.shown).toBe(3);
  });

  it("goes straight to the newest service when choices come quickly", () => {
    let { clock, sand } = run(undefined, undefined, 2000);
    for (const k of [1, 2, 5]) {
      clock = chooseService(clock, k);
      ({ sand } = run(clock, sand, 100));
    }
    ({ sand } = run(clock, sand, 500));
    expect(sand.shown).toBe(5);
  });

  it("shows the finished drawing at once when still (paused or reduced motion), even for a new choice", () => {
    const clock = chooseService(togglePause(startClock()), 3);
    expect(sandStep(startSand(), clock, 0, true)).toEqual({ shown: 3, build: 1, move: 2, fall: 0 });
  });
});

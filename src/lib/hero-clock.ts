/**
 * The Home hero's one shared state (D299): which service is on show and how long it has been on.
 * The bar, the photos and the sand drawing all read it, so they can never drift apart. Pure, so the
 * hero's timing is tested without a browser.
 */

/** One service's turn, in ms: six turns make the 33s loop. */
export const HERO_TURN = 5500;
/** The longest step one frame may take, so a slow computer slows everything equally. */
export const HERO_MAX_STEP = 250;

export interface HeroClock {
  /** The service on show. */
  k: number;
  /** Its time on show so far, in ms. */
  t: number;
  paused: boolean;
}

export const startClock = (): HeroClock => ({ k: 0, t: 0, paused: false });

/** Moves the clock on by `dt` ms (capped), passing to the next of `count` services at each turn. */
export function advanceClock(clock: HeroClock, dt: number, count: number): HeroClock {
  if (clock.paused) return clock;
  const t = clock.t + Math.min(Math.max(dt, 0), HERO_MAX_STEP);
  return t < HERO_TURN ? { ...clock, t } : { ...clock, k: (clock.k + 1) % count, t: t - HERO_TURN };
}

/** Shows service `k` from the start of its turn; a paused clock stays paused. */
export const chooseService = (clock: HeroClock, k: number): HeroClock => ({ ...clock, k, t: 0 });

export const togglePause = (clock: HeroClock): HeroClock => ({ ...clock, paused: !clock.paused });

/**
 * Where the sand drawing is: which service it draws, how far it has built (0–1, lowest part first),
 * how far its moving part has travelled (0–2, motion graphics only) and how far it has fallen onto
 * the heap (0–1).
 */
export interface SandState {
  shown: number;
  build: number;
  move: number;
  fall: number;
}

/** Built by 1.3s, the moving part (two legs, 1.05s each) done 2.1s later, falling from 4.8s, and an old drawing gone in 0.45s. */
const BUILD_MS = 1300;
const MOVE_MS = 1050;
const FALL_AT = 4800;
const FALL_MS = 650;
const DROP_MS = 450;

export const startSand = (): SandState => ({ shown: -1, build: 0, move: 0, fall: 0 });

const fresh = (k: number): SandState => ({ shown: k, build: 0, move: 0, fall: 0 });

/**
 * The sand's next state after `dt` ms. `still` (paused or reduced motion) shows the service's
 * finished drawing at once. A new service first drops the old drawing, quickly, then starts its own;
 * with quick choices the drop simply ends on the newest one.
 */
export function sandStep(sand: SandState, clock: HeroClock, dt: number, still: boolean): SandState {
  if (still) return { shown: clock.k, build: 1, move: 2, fall: 0 };
  if (sand.shown < 0) return fresh(clock.k);
  if (sand.shown !== clock.k) {
    const fall = sand.fall + dt / DROP_MS;
    return fall >= 1 || sand.build < 0.05 ? fresh(clock.k) : { ...sand, fall };
  }
  if (clock.t > FALL_AT) return { ...sand, fall: Math.min(1, sand.fall + dt / FALL_MS) };
  const build = Math.min(1, sand.build + dt / BUILD_MS);
  const move = sand.build >= 1 ? Math.min(2, sand.move + dt / MOVE_MS) : sand.move;
  return { ...sand, build, move };
}

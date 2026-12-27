/**
 * The Work hero's ring of photos, as pure maths: where each photo stands while the ring turns around
 * the headline. Angle 0 is the front of the ring (nearest the visitor), and half a turn is the back.
 */

const FULL_TURN = Math.PI * 2;
/** One full turn, in seconds. */
export const RING_SECONDS = 22;
/** The drawing's ring is made for a space this high; other heights scale it. */
const BOARD_HEIGHT = 690;

export interface RingSize {
  /** The ring's half width and half height, in px. */
  rx: number;
  ry: number;
  /** The photos' size against their own width. */
  scale: number;
}

/** The ring that fits a space: under the headline's sides on a wide screen, a small one above it on phones. */
export function ringSize(width: number, height: number): RingSize {
  if (width < 1024) return { rx: Math.min(width * 0.37, 640), ry: 88, scale: 0.56 };
  const fit = Math.min(height / BOARD_HEIGHT, 1.35);
  return { rx: Math.min(width * 0.415, 640 * Math.max(fit, 1)), ry: 224 * fit, scale: Math.min(fit, 1.2) };
}

/** How far the ring turns in `seconds`; it spins faster while it opens (`open` from 0 to 1). */
export const ringStep = (seconds: number, open: number): number => seconds * (FULL_TURN / RING_SECONDS + (1 - open) * 1.6);

/** The shortest way round from one turn to another, −π to π. */
export const shortestTurn = (from: number, to: number): number => Math.atan2(Math.sin(to - from), Math.cos(to - from));

/** The turn that brings photo `index` of `count` to the front. */
export const turnToFront = (index: number, count: number): number => (-index * FULL_TURN) / count;

export interface RingPlace {
  x: number;
  y: number;
  /** The photo's turn about its upright axis, in radians: it shows its other side at the back. */
  flip: number;
  /** A slight lean, in degrees. */
  lean: number;
  scale: number;
  z: number;
}

/** Where photo `index` of `count` stands. `tilt` (px) leans the whole ring towards the pointer. */
export function ringPlace(index: number, count: number, turn: number, size: RingSize, open = 1, tilt = 0): RingPlace {
  const angle = (index * FULL_TURN) / count + turn;
  const front = Math.cos(angle);
  const out = 1 - Math.pow(1 - open, 3);
  return {
    x: Math.sin(angle) * size.rx * out,
    y: (front * size.ry + Math.sin(angle) * tilt) * out,
    // The photo turns quickly at the sides and slowly at the front, so it faces the visitor for longer.
    flip: angle - 0.36 * Math.sin(2 * angle),
    lean: Math.sin(angle * 2 + index) * 3,
    scale: (0.86 + 0.3 * front) * size.scale * (0.5 + 0.5 * out),
    // The front half passes over the headline (z-index 100), the back half behind it.
    z: Math.round((front + 1) * 40) + (front > 0 ? 110 : 0),
  };
}

/** A point in the map's drawing. */
export interface Point {
  x: number;
  y: number;
}

/**
 * The length of a quadratic Bézier curve (an SVG `M a Q c b` path), measured by walking it in
 * small straight steps. The map needs it to draw dashes in drawing pixels on arcs that use a
 * pathLength of 100.
 */
export function quadraticLength(a: Point, c: Point, b: Point, steps = 200): number {
  const at = (t: number): Point => {
    const s = 1 - t;
    return { x: s * s * a.x + 2 * s * t * c.x + t * t * b.x, y: s * s * a.y + 2 * s * t * c.y + t * t * b.y };
  };
  let length = 0;
  let previous = a;
  for (let i = 1; i <= steps; i++) {
    const next = at(i / steps);
    length += Math.hypot(next.x - previous.x, next.y - previous.y);
    previous = next;
  }
  return length;
}

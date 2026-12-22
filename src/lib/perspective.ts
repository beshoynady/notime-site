/** A four-cornered shape in a picture: top-left, top-right, bottom-right, bottom-left, in its pixels. */
export type Quad = readonly [readonly [number, number], readonly [number, number], readonly [number, number], readonly [number, number]];

/** Three decimals are plenty for a picture's pixels, and keep the SVG short. */
const short = (n: number) => String(+n.toFixed(3));

/**
 * Lays a flat W×H drawing onto a quad of a picture seen at an angle (a laptop's screen, say), for an
 * SVG drawn in the picture's own pixels. SVG transforms are flat (affine), and a screen in perspective
 * is not, so each part of the drawing gets its own matrix: `place(x, y)` returns the SVG `matrix()`
 * that puts the drawing's point (x, y) exactly where it falls on the quad, its axes along the quad's
 * at that point. Small parts drawn around their own origin then look right anywhere on the screen.
 */
export function onQuad(quad: Quad, width: number, height: number) {
  // The projective map from the unit square to the quad (Heckbert's closed form).
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = quad;
  const sx = x0 - x1 + x2 - x3;
  const sy = y0 - y1 + y2 - y3;
  const dx1 = x1 - x2;
  const dx2 = x3 - x2;
  const dy1 = y1 - y2;
  const dy2 = y3 - y2;
  const den = dx1 * dy2 - dx2 * dy1;
  const g = (sx * dy2 - dx2 * sy) / den;
  const h = (dx1 * sy - sx * dy1) / den;
  const a = x1 - x0 + g * x1;
  const b = x3 - x0 + h * x3;
  const d = y1 - y0 + g * y1;
  const e = y3 - y0 + h * y3;

  return (x: number, y: number) => {
    const u = x / width;
    const v = y / height;
    const w = g * u + h * v + 1;
    const px = (a * u + b * v + x0) / w;
    const py = (d * u + e * v + y0) / w;
    // How far the picture moves for one unit of the drawing along x and along y, at this point.
    const ax = (a - px * g) / w / width;
    const ay = (d - py * g) / w / width;
    const bx = (b - px * h) / w / height;
    const by = (e - py * h) / w / height;
    return `matrix(${[ax, ay, bx, by, px, py].map(short).join(" ")})`;
  };
}

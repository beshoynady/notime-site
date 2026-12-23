/** A four-cornered shape in a picture: top-left, top-right, bottom-right, bottom-left, in its pixels. */
export type Quad = readonly [readonly [number, number], readonly [number, number], readonly [number, number], readonly [number, number]];

/** Three decimals are plenty for a picture's pixels, and keep the SVG short. */
const short = (n: number) => String(+n.toFixed(3));

/**
 * Lays a flat W×H drawing onto a quad of a picture seen at an angle (a laptop's screen, say), for an
 * SVG drawn in the picture's own pixels. SVG transforms are flat (affine), and a screen in perspective
 * is not. `point(x, y)` is where the drawing's point (x, y) falls on the quad, for a path's corners;
 * `matrix(x, y)` is the SVG `matrix()` that puts a small part drawn around its own origin there, its
 * axes along the quad's at that point, so text and dots look right anywhere on the screen.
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

  /** The drawing's point on the quad, and the projective divisor there. */
  const project = (x: number, y: number) => {
    const u = x / width;
    const v = y / height;
    const w = g * u + h * v + 1;
    return [(a * u + b * v + x0) / w, (d * u + e * v + y0) / w, w] as const;
  };

  /** Where the drawing's point lands, to a hundredth of a pixel. */
  const point = (x: number, y: number): [number, number] => {
    const [px, py] = project(x, y);
    return [+px.toFixed(2), +py.toFixed(2)];
  };

  return {
    point,
    matrix(x: number, y: number) {
      const [px, py, w] = project(x, y);
      // How far the picture moves for one unit of the drawing along x and along y, at this point.
      const axes = [(a - px * g) / w / width, (d - py * g) / w / width, (b - px * h) / w / height, (e - py * h) / w / height];
      return `matrix(${[...axes.map(short), ...point(x, y)].join(" ")})`;
    },
  };
}

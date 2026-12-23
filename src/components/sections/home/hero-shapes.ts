/**
 * The six sand drawings of the Home hero (owner, D299), one per specialty in the hero's order. One
 * family on a 240×220 board: the same 11-unit round line, with solid parts so each reads at once in
 * sand. Each is drawn with the 2D canvas API; the sand scene samples its ink into grain positions.
 * Visual Production's drawing also has a moving part: a circle that runs along the curve, becomes a
 * square, then the play sign in its frame (`moving`: where those grains start, pass and end).
 */
// Drawn in the scene's worker, on an OffscreenCanvas.
type Ctx = OffscreenCanvasRenderingContext2D;
type Point = [number, number];

export const SHAPE_W = 240;
export const SHAPE_H = 220;

export interface SandShape {
  still: (x: Ctx) => void;
  moving?: [(x: Ctx) => void, (x: Ctx) => void, (x: Ctx) => void];
}

/** A path through the points (not stroked or filled). */
function path(x: Ctx, points: Point[]) {
  x.beginPath();
  points.forEach(([px, py], i) => (i ? x.lineTo(px, py) : x.moveTo(px, py)));
}

function roundBox(x: Ctx, left: number, top: number, w: number, h: number, r: number) {
  x.beginPath();
  x.roundRect(left, top, w, h, r);
}

function disc(x: Ctx, cx: number, cy: number, r: number) {
  x.beginPath();
  x.arc(cx, cy, r, 0, Math.PI * 2);
  x.fill();
}

/** Erases what `draw` paints, to leave gaps (the comment's dots, the room round the phone). */
function cut(x: Ctx, draw: () => void) {
  x.save();
  x.globalCompositeOperation = "destination-out";
  draw();
  x.restore();
}

function heart(x: Ctx, cx: number, cy: number, s: number) {
  x.save();
  x.translate(cx, cy);
  x.scale(s, s);
  x.beginPath();
  x.moveTo(0, 30);
  x.bezierCurveTo(-52, -2, -28, -38, 0, -14);
  x.bezierCurveTo(28, -38, 52, -2, 0, 30);
  x.fill();
  x.restore();
}

function play(x: Ctx, cx: number, cy: number, s: number) {
  path(x, [
    [cx - s * 0.75, cy - s],
    [cx + s, cy],
    [cx - s * 0.75, cy + s],
  ]);
  x.closePath();
  x.fill();
}

/** Events & Hospitality: an Emirati coffee pot (dallah) and its cup. */
function events(x: Ctx) {
  path(x, [
    [104, 30],
    [104, 14],
  ]);
  x.stroke();
  disc(x, 104, 12, 8);
  x.beginPath();
  x.moveTo(74, 58);
  x.quadraticCurveTo(78, 30, 104, 30);
  x.quadraticCurveTo(130, 30, 134, 58);
  x.closePath();
  x.fill();
  x.beginPath();
  x.moveTo(80, 70);
  x.lineTo(128, 70);
  x.bezierCurveTo(118, 104, 158, 124, 158, 164);
  x.quadraticCurveTo(158, 196, 140, 204);
  x.lineTo(68, 204);
  x.quadraticCurveTo(50, 196, 50, 164);
  x.bezierCurveTo(50, 124, 90, 104, 80, 70);
  x.closePath();
  x.stroke();
  x.beginPath();
  x.moveTo(56, 146);
  x.bezierCurveTo(30, 132, 34, 88, 8, 62);
  x.lineTo(36, 66);
  x.bezierCurveTo(54, 80, 56, 104, 70, 112);
  x.closePath();
  x.fill();
  x.beginPath();
  x.moveTo(134, 62);
  x.bezierCurveTo(196, 50, 196, 128, 156, 146);
  x.stroke();
  path(x, [
    [52, 164],
    [156, 164],
  ]);
  x.stroke();
  x.beginPath();
  x.moveTo(182, 166);
  x.lineTo(232, 166);
  x.quadraticCurveTo(230, 204, 207, 206);
  x.quadraticCurveTo(184, 204, 182, 166);
  x.fill();
}

/** Marketing & Social Media: a phone with a play sign, a heart and a comment leaving it. */
function social(x: Ctx) {
  roundBox(x, 40, 12, 104, 196, 22);
  x.stroke();
  play(x, 92, 108, 26);
  path(x, [
    [80, 188],
    [104, 188],
  ]);
  x.stroke();
  heart(x, 194, 54, 1.05);
  roundBox(x, 164, 106, 70, 50, 16);
  x.fill();
  path(x, [
    [178, 150],
    [174, 178],
    [204, 152],
  ]);
  x.closePath();
  x.fill();
  cut(x, () => [182, 199, 216].forEach((cx) => disc(x, cx, 131, 5)));
}

/** Websites & Apps: a browser window with a phone in front. */
function web(x: Ctx) {
  roundBox(x, 8, 18, 196, 156, 16);
  x.stroke();
  path(x, [
    [8, 56],
    [204, 56],
  ]);
  x.stroke();
  [32, 52, 72].forEach((cx) => disc(x, cx, 37, 6));
  roundBox(x, 32, 78, 62, 44, 6);
  x.fill();
  path(x, [
    [32, 146],
    [110, 146],
  ]);
  x.stroke();
  cut(x, () => {
    roundBox(x, 128, 70, 108, 146, 24);
    x.fill();
  });
  roundBox(x, 146, 86, 76, 124, 16);
  x.stroke();
  roundBox(x, 166, 110, 36, 34, 5);
  x.fill();
  path(x, [
    [168, 164],
    [200, 164],
  ]);
  x.stroke();
  path(x, [
    [178, 190],
    [190, 190],
  ]);
  x.stroke();
}

/** The square of the motion graphics drawing, turned a little, `half` units from its middle. */
function tiltedSquare(x: Ctx, half: number) {
  x.save();
  x.translate(122, 184);
  x.rotate(0.18);
  roundBox(x, -half, -half, half * 2, half * 2, 7);
  x.fill();
  x.restore();
}

/** Visual Production: the frame, the dotted curve, and the circle and square resting on it. */
function motion(x: Ctx) {
  roundBox(x, 84, 10, 148, 108, 16);
  x.stroke();
  x.save();
  x.lineWidth = 7;
  x.setLineDash([1, 15]);
  x.beginPath();
  x.moveTo(52, 168);
  x.bezierCurveTo(66, 130, 90, 140, 104, 160);
  x.stroke();
  x.beginPath();
  x.moveTo(146, 172);
  x.bezierCurveTo(170, 168, 176, 150, 172, 132);
  x.stroke();
  x.restore();
  disc(x, 30, 184, 25);
  tiltedSquare(x, 25);
}

/** PR & Influencers: a megaphone with sound waves. */
function voice(x: Ctx) {
  x.beginPath();
  x.moveTo(66, 78);
  x.lineTo(148, 26);
  x.quadraticCurveTo(156, 24, 156, 34);
  x.lineTo(156, 166);
  x.quadraticCurveTo(156, 176, 148, 172);
  x.lineTo(66, 124);
  x.closePath();
  x.fill();
  roundBox(x, 12, 78, 42, 46, 12);
  x.fill();
  path(x, [
    [40, 136],
    [54, 192],
    [82, 192],
    [72, 142],
  ]);
  x.stroke();
  for (const r of [38, 74]) {
    x.beginPath();
    x.arc(150, 100, r, -0.72, 0.72);
    x.stroke();
  }
}

/** Print & Gifts: a gift box with a ribbon. */
function gift(x: Ctx) {
  roundBox(x, 32, 104, 176, 104, 10);
  x.stroke();
  roundBox(x, 16, 66, 208, 38, 9);
  x.stroke();
  roundBox(x, 106, 66, 28, 142, 2);
  x.fill();
  x.lineWidth = 13;
  x.beginPath();
  x.moveTo(120, 64);
  x.bezierCurveTo(48, 66, 44, 4, 78, 10);
  x.bezierCurveTo(104, 14, 116, 44, 120, 64);
  x.bezierCurveTo(124, 44, 136, 14, 162, 10);
  x.bezierCurveTo(196, 4, 192, 66, 120, 64);
  x.stroke();
}

/** The drawings in the hero's order (heroSets in src/content/home.ts). */
export const SAND_SHAPES: SandShape[] = [
  { still: events },
  { still: social },
  { still: web },
  {
    still: motion,
    moving: [(x) => disc(x, 30, 184, 27), (x) => tiltedSquare(x, 26), (x) => play(x, 156, 64, 32)],
  },
  { still: voice },
  { still: gift },
];

/**
 * The stand's small model, drawn in code: a floor, two walls, a header, a counter and a plant on a
 * cutting mat, seen from above at an angle. Each piece has its place in the order of assembly (`--n`).
 */
import { nth } from "../frame-parts";

const NAVY = "#233f7d";
const SHADE = "#1a2f60";

type Point = [x: number, y: number, z: number];

/** A point of the model on the sheet. */
const at = ([x, y, z]: Point) => `${(320 + (x - y) * 29.4).toFixed(1)} ${(330 + (x + y) * 17 - z * 34).toFixed(1)}`;
const outline = (points: Point[]) => `M${points.map(at).join("L")}Z`;

/** A box's three visible sides: its top, its front and its end. */
function Block({ from: [x, y, z], size: [a, b, c], colours: [top, front, end], n }: { from: Point; size: Point; colours: [string, string, string]; n: number }) {
  const [right, near, up] = [x + a, y + b, z + c];
  return (
    <g style={nth(n)}>
      <path
        d={outline([
          [x, y, up],
          [right, y, up],
          [right, near, up],
          [x, near, up],
        ])}
        fill={top}
      />
      <path
        d={outline([
          [x, near, z],
          [right, near, z],
          [right, near, up],
          [x, near, up],
        ])}
        fill={front}
      />
      <path
        d={outline([
          [right, y, z],
          [right, near, z],
          [right, near, up],
          [right, y, up],
        ])}
        fill={end}
      />
    </g>
  );
}

/** The mat's lines. */
const GRID = Array.from({ length: 13 }, (_, i) => i - 6)
  .map((i) => `M${at([i, -6.6, 0])}L${at([i, 6.6, 0])}M${at([-6.6, i, 0])}L${at([6.6, i, 0])}`)
  .join("");

/** The colours on the back wall. */
const PANEL: [string, Point[]][] = [
  [
    "#17a2b8",
    [
      [-1.6, -3.58, 1.6],
      [2.6, -3.58, 1.6],
      [2.6, -3.58, 4.2],
      [-1.6, -3.58, 4.2],
    ],
  ],
  [
    "#f5b914",
    [
      [-1.6, -3.58, 1.6],
      [2.6, -3.58, 1.6],
      [2.6, -3.58, 2.7],
    ],
  ],
  [
    "#e4452f",
    [
      [-1.6, -3.58, 4.2],
      [0.4, -3.58, 4.2],
      [-1.6, -3.58, 2.2],
    ],
  ],
];

const LEAVES = [
  [-50, "#3b7d4f"],
  [-22, "#4f9a63"],
  [8, "#2f6b43"],
  [38, "#4f9a63"],
] as const;

export function StandModel({ name }: { name: string }) {
  return (
    <svg viewBox="-80 -30 800 600" className="fa-model" aria-hidden="true">
      <path
        d={outline([
          [-6.6, -6.6, 0],
          [6.6, -6.6, 0],
          [6.6, 6.6, 0],
          [-6.6, 6.6, 0],
        ])}
        fill="#2f7a5d"
      />
      <path d={GRID} stroke="rgb(255 255 255 / 0.28)" strokeWidth="1.2" />
      <g className="fa-pieces">
        <Block n={0} from={[-4, -4, 0]} size={[8, 8, 0.3]} colours={["#f3ead9", "#cdbd9f", "#b8a684"]} />
        <Block n={1} from={[-4, -4, 0.3]} size={[8, 0.4, 5]} colours={["#fff", "#fdfdfb", "#d8dce6"]} />
        <Block n={2} from={[-4, -4, 0.3]} size={[0.4, 8, 5]} colours={["#fff", NAVY, "#eef1f8"]} />
        <g style={nth(3)}>
          {PANEL.map(([colour, points]) => (
            <path key={colour} d={outline(points)} fill={colour} />
          ))}
        </g>
        <Block n={4} from={[3.4, -4, 0.3]} size={[0.6, 0.6, 5]} colours={[NAVY, NAVY, SHADE]} />
        <g style={nth(5)}>
          <Block n={5} from={[-4, -3.6, 5.3]} size={[8, 1.4, 0.8]} colours={[NAVY, "#fff", NAVY]} />
          <text transform={`translate(${at([-0.1, -2.2, 5.6])}) skewY(30)`} y="6" textAnchor="middle" fontSize="21" fontWeight="800" fill={NAVY}>
            {name}
          </text>
        </g>
        <Block n={6} from={[0.6, 1.2, 0.3]} size={[2.8, 1.1, 1.4]} colours={["#fff", NAVY, SHADE]} />
        <g style={nth(7)}>
          <Block n={7} from={[-3.2, 1.6, 0.3]} size={[0.9, 0.9, 0.8]} colours={["#fff", "#e6e9f0", "#c9cfdd"]} />
          <g transform={`translate(${at([-2.75, 2.05, 1.1])})`}>
            {LEAVES.map(([turn, colour]) => (
              <ellipse key={turn} cy="-14" rx="7" ry="22" transform={`rotate(${turn})`} fill={colour} />
            ))}
          </g>
        </g>
      </g>
    </svg>
  );
}

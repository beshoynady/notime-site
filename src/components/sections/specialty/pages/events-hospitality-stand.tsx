/** The Exhibitions section's two drawings of one stand, 9 by 6 metres: its floor plan and its 3D design. */

const LINE = "#634731";
const INK = "#2e2017";
const PAPER = "#fffaf0";

/** The stand from above, with its measurements, the screen, two tables, the reception and four plants. */
export function StandPlan({ words }: { words: Record<string, string> }) {
  const table = (x: number) => (
    <g key={x} stroke={LINE}>
      <circle cx={x} cy={165} r={17} fill={PAPER} strokeWidth={2} />
      {[
        [-28, 0],
        [28, 0],
        [0, -28],
        [0, 28],
      ].map(([dx, dy]) => (
        <circle key={`${dx},${dy}`} cx={x + dx} cy={165 + dy} r={7} fill="#ead4ab" strokeWidth={1.5} />
      ))}
    </g>
  );
  const plant = ([x, y]: number[]) => (
    <g key={`${x},${y}`}>
      <rect x={x} y={y} width={30} height={30} fill="#dfe9d8" stroke={LINE} strokeWidth={2} />
      <circle cx={x + 15} cy={y + 15} r={9} fill="#5c9468" />
    </g>
  );
  const grid = [...Array.from({ length: 11 }, (_, i) => `M${150 + i * 40} 46V326`), ...Array.from({ length: 6 }, (_, i) => `M110 ${86 + i * 40}H590`)].join("");
  return (
    <svg viewBox="0 0 660 371" className="ex-plan">
      <rect x={110} y={46} width={480} height={280} fill={PAPER} />
      <path className="ex-grid" d={grid} stroke="#e2cfa9" />
      <path className="ex-walls" pathLength={1} d="M110 326V46H590" fill="none" stroke={INK} strokeWidth={9} />
      <path d="M590 46V326H110" fill="none" stroke={LINE} strokeWidth={2} strokeDasharray="7 6" />
      <rect x={190} y={56} width={320} height={16} fill="#8fb3dd" stroke={LINE} strokeWidth={2} />
      {[255, 445].map(table)}
      <rect x={250} y={258} width={200} height={42} fill={PAPER} stroke={LINE} strokeWidth={2} />
      {[
        [124, 60],
        [546, 60],
        [546, 284],
        [124, 284],
      ].map(plant)}
      <path d="M110 22H590M110 14v16M590 14v16M82 46V326M74 46h16M74 326h16" stroke={INK} strokeWidth={2} fill="none" />
      <text x={350} y={98}>
        {words.screen}
      </text>
      <text x={350} y={285}>
        {words.desk}
      </text>
      <text x={350} y={28}>
        {words.width}
      </text>
      <text x={62} y={191}>
        {words.depth}
      </text>
    </svg>
  );
}

type Point = [x: number, y: number, z?: number];

/** Where a point of the stand (in the drawing's units, z up) falls on the 660×371 picture. */
const project = ([x, y, z = 0]: Point) => [330 + (x - y) * 38.97, 106 + (x + y) * 22.5 - z * 45];

/** A flat shape of the stand. */
function Face({ at, fill, stroke = LINE, width = 1.5 }: { at: Point[]; fill: string; stroke?: string; width?: number }) {
  const points = at
    .map(project)
    .map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`)
    .join(" ");
  return <polygon points={points} fill={fill} stroke={stroke} strokeWidth={width} strokeLinejoin="round" />;
}

/** A box from its corner and its size, with the colours of its top and its two seen sides. */
function Box({ from: [x, y, z = 0], size: [a, b, h], colors: [top, front, side] }: { from: Point; size: [number, number, number]; colors: [string, string, string] }) {
  const far = x + a;
  const near = y + b;
  const up = z + h;
  return (
    <>
      <Face
        fill={front}
        at={[
          [x, near, z],
          [far, near, z],
          [far, near, up],
          [x, near, up],
        ]}
      />
      <Face
        fill={side}
        at={[
          [far, y, z],
          [far, near, z],
          [far, near, up],
          [far, y, up],
        ]}
      />
      <Face
        fill={top}
        at={[
          [x, y, up],
          [far, y, up],
          [far, near, up],
          [x, near, up],
        ]}
      />
    </>
  );
}

/** A plant's leaves: their place over the pot, their turn and their green. */
const LEAVES: [dx: number, dy: number, turn: number, green: string][] = [
  [-10, -9, 35, "#2f6b3f"],
  [10, -9, -35, "#3b8350"],
  [0, -17, 90, "#2f6b3f"],
  [-4, -4, 10, "#4c9a62"],
];

function Plant({ x, y }: { x: number; y: number }) {
  const [cx, cy] = project([x + 0.25, y + 0.25, 0.5]).map(Math.round);
  return (
    <>
      <Box from={[x, y]} size={[0.5, 0.5, 0.45]} colors={["#6b4a30", "#fff", "#e8e8e5"]} />
      {LEAVES.map(([dx, dy, turn, green]) => (
        <ellipse key={turn} cx={cx + dx} cy={cy + dy} rx={13} ry={7} fill={green} transform={`rotate(${turn} ${cx + dx} ${cy + dy})`} />
      ))}
    </>
  );
}

const WHITE: [string, string, string] = ["#fff", "#e8e8e5", "#d9d9d6"];
const NAVY = "#22335f";

/** A wall's panel between two heights: on the left wall (`x` 0) or the right one (`y` 0). */
const panel = (wall: "left" | "right", from: number, to: number, low: number, high: number): Point[] =>
  [
    [from, low],
    [to, low],
    [to, high],
    [from, high],
  ].map(([along, z]) => (wall === "left" ? [0.02, along, z] : [along, 0, z]));

/** The stand in 3D: two walls with a screen and the client's logo, two seats, the reception and three plants. */
export function StandModel({ logo }: { logo: string }) {
  const [x, y] = project([2.8, 0, 1.15]);
  return (
    <svg viewBox="0 0 660 371" className="ex-model">
      <Box from={[-0.15, -0.15, -0.2]} size={[6.3, 4.8, 0.2]} colors={["#efe0c4", "#c9ae84", "#b89a6d"]} />
      {[1, 2, 3, 4, 5].map((plank) => (
        <Face
          key={plank}
          fill="none"
          stroke="#d8c29a"
          width={1}
          at={[
            [plank, 0],
            [plank, 4.5],
          ]}
        />
      ))}
      <Box from={[-0.15, 0]} size={[0.15, 4.5, 2.1]} colors={["#fff", "#f3f3f1", "#fbfbfa"]} />
      <Box from={[0, -0.15]} size={[6, 0.15, 2.1]} colors={["#fff", "#fbfbfa", "#e8e8e5"]} />
      <Face at={panel("left", 0.5, 3.9, 0.5, 1.8)} fill={NAVY} />
      <Face at={panel("left", 0.8, 3.6, 0.65, 1.65)} fill="#4f8fd9" />
      <Face
        fill="#f08a5d"
        stroke="none"
        at={[
          [0.02, 0.8, 0.65],
          [0.02, 2.2, 0.65],
          [0.02, 3, 1.65],
          [0.02, 1.7, 1.65],
        ]}
      />
      <Face at={panel("right", 1, 4.6, 0.6, 1.7)} fill={NAVY} />
      <text transform={`translate(${x.toFixed(1)} ${(y + 6).toFixed(1)}) matrix(.866 .5 0 1 0 0)`}>{logo}</text>
      <Plant x={0.35} y={0.3} />
      <Plant x={5.2} y={0.3} />
      <Box from={[1.7, 1.7]} size={[0.9, 0.9, 0.55]} colors={WHITE} />
      <Box from={[3.6, 1.4]} size={[0.9, 0.9, 0.55]} colors={WHITE} />
      <Box from={[1.4, 3.5]} size={[2.6, 0.6, 0.8]} colors={["#fff", NAVY, "#1a274a"]} />
      <Plant x={5.2} y={3.7} />
    </svg>
  );
}

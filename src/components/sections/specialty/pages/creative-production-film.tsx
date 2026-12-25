/**
 * The motion graphics section's own video, a café opening, drawn here and played by its CSS
 * (creative-production-film.css): a bean sprouts, a cup fills and its steam draws a street, a shop
 * opens on it, and its awning becomes the logo. Each shot covers the one before, so a still film shows
 * the last one. The same shots stand alone as pencil drawings.
 */
import type { CSSProperties, ReactNode } from "react";
import "./creative-production-film.css";

const GREEN = "#1d5a49";
const LEAF_GREEN = "#7fb069";
const SOFT_GREEN = "#276b57";
const ORANGE = "#f2913d";
const SOFT_ORANGE = "#f8b36b";
const CREAM = "#fdf1d8";
const BROWN = "#5a3422";

const LEAF = "M0 0C-46 -8 -74 -46 -70 -92C-26 -86 2 -50 0 0Z";

/** A part that moves in its shot: how (`mf-…`) and when, in seconds from the shot's start. */
function Part({ move, at = 0, children }: { move: string; at?: number; children: ReactNode }) {
  return (
    <g className={`mf-part mf-${move}`} style={{ "--at": `${at}s` } as CSSProperties}>
      {children}
    </g>
  );
}

/** The shot's colour, wider and taller than the picture, so any screen's shape is filled. */
const Ground = ({ fill }: { fill: string }) => <rect x={-400} y={-400} width={1440} height={1160} fill={fill} className="mf-ground" />;

/** A striped awning with scalloped ends. */
function Awning({ x, y, width, height, colours }: { x: number; y: number; width: number; height: number; colours: [string, string] }) {
  const stripe = width / 6;
  return Array.from({ length: 6 }, (_, i) => (
    <path key={i} d={`M${x + i * stripe} ${y}h${stripe}v${height}a${stripe / 2} ${stripe / 2} 0 0 1 ${-stripe} 0z`} fill={colours[i % 2]} />
  ));
}

/** 1: a coffee bean falls, bounces and sprouts two leaves. */
function BeanShot() {
  return (
    <>
      <Ground fill={ORANGE} />
      <circle cx={320} cy={152} r={128} fill={SOFT_ORANGE} className="mf-ground" />
      <ellipse cx={320} cy={248} rx={92} ry={10} fill="#d9772a" />
      <g transform="translate(320 232)">
        <Part move="sprout" at={1.4}>
          <path d={LEAF} fill={GREEN} />
        </Part>
        <g transform="scale(-1 1)">
          <Part move="sprout" at={1.6}>
            <path d={LEAF} fill={LEAF_GREEN} />
          </Part>
        </g>
      </g>
      <Part move="fall">
        <g transform="rotate(28 320 150)">
          <ellipse cx={320} cy={150} rx={50} ry={74} fill={BROWN} />
          <path d="M320 78C292 118 348 172 320 222" stroke={CREAM} strokeWidth={8} className="mf-line" />
        </g>
      </Part>
    </>
  );
}

/** 2: a cup rises and fills, and its steam draws the street. */
function CupShot() {
  return (
    <>
      <Ground fill={GREEN} />
      <circle cx={320} cy={190} r={118} fill={SOFT_GREEN} className="mf-ground" />
      <Part move="rise">
        <path d="M388 168h26a30 30 0 0 1 0 60h-34" stroke={CREAM} strokeWidth={14} className="mf-line" />
        <path d="M244 146H396V206A62 62 0 0 1 334 268H306A62 62 0 0 1 244 206Z" fill={CREAM} />
      </Part>
      <Part move="fill" at={0.5}>
        <path d="M256 172H384V206A50 50 0 0 1 334 256H306A50 50 0 0 1 256 206Z" fill={BROWN} />
      </Part>
      <rect x={222} y={276} width={196} height={10} rx={5} fill={ORANGE} />
      <Part move="steam" at={0.9}>
        <path
          d="M320 132C296 112 344 96 320 74C300 58 230 74 200 74V48H160V74H120V34H84V74H30M320 74C344 58 400 74 430 74V40H474V74H512V54H552V74H610"
          stroke={SOFT_ORANGE}
          strokeWidth={6}
          pathLength={100}
          className="mf-line"
        />
      </Part>
    </>
  );
}

/** A neighbouring building: where it stands, its size, its wall and its windows. */
function Building({ x, width, height, wall, window }: { x: number; width: number; height: number; wall: string; window: string }) {
  return (
    <>
      <rect x={x} y={282 - height} width={width} height={height} fill={wall} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={x + 12 + i * ((width - 48) / 2)} y={300 - height} width={24} height={30} rx={3} fill={window} />
      ))}
      <rect x={x + 16} y={226} width={width - 32} height={56} rx={4} fill={window} />
    </>
  );
}

/** Someone walking to the shop, from the start or (`-1`) from the other side. */
function Person({ x, colour, size, at, from = 1 }: { x: number; colour: string; size: number; at: number; from?: 1 | -1 }) {
  return (
    <g transform={`translate(${x} 282) scale(${size * from} ${size})`}>
      <Part move="walk" at={at}>
        <circle cy={-66} r={11} fill={BROWN} />
        <path d="M-13 -18V-38a13 13 0 0 1 26 0V-18Z" fill={colour} />
        <path d="M-6 -20L-12 0M6 -20L13 0" stroke={BROWN} strokeWidth={7} className="mf-line" />
      </Part>
    </g>
  );
}

/** 3: the street, where one shop's awning opens and people walk to it. */
function StreetShot() {
  return (
    <>
      <Ground fill="#fbd9ac" />
      <circle cx={540} cy={62} r={30} fill={ORANGE} />
      <Building x={0} width={102} height={168} wall="#d9825b" window="#f9cda3" />
      <Building x={106} width={106} height={206} wall="#7aa79a" window="#d3e6dc" />
      <Building x={428} width={104} height={186} wall="#c9a45c" window="#f5e3b8" />
      <Building x={536} width={104} height={216} wall="#a9654a" window="#f3c6a5" />
      <rect x={216} y={74} width={208} height={208} fill={CREAM} />
      <rect x={236} y={94} width={168} height={44} rx={4} fill={BROWN} />
      <path d="M306 104h22v14a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9zM328 107h5a5 5 0 0 1 0 10h-5" fill={CREAM} />
      <rect x={236} y={196} width={100} height={70} rx={4} fill="#ffd894" />
      <rect x={350} y={190} width={54} height={92} rx={4} fill={GREEN} />
      <rect x={-400} y={282} width={1440} height={500} fill={GREEN} className="mf-ground" />
      <Part move="unroll" at={0.4}>
        <Awning x={206} y={146} width={228} height={34} colours={[GREEN, ORANGE]} />
      </Part>
      <Person x={176} colour={ORANGE} size={1} at={0.4} />
      <Person x={132} colour="#fffaf0" size={0.92} at={0.6} />
      <Person x={462} colour="#c94f3d" size={1} at={0.5} from={-1} />
      <Person x={508} colour="#2f7fa3" size={0.92} at={0.7} from={-1} />
    </>
  );
}

/** 4: the awning over the café's name, and (`soon`) the line under it. */
function BrandShot({ name, soon, tall = false }: { name: string; soon?: string; tall?: boolean }) {
  const long = name.length > 7;
  return (
    <>
      <Ground fill={GREEN} />
      <circle cx={320} cy={176} r={150} fill={SOFT_GREEN} className="mf-ground" />
      <Part move="lift">
        <Awning x={214} y={56} width={212} height={34} colours={[CREAM, ORANGE]} />
      </Part>
      <Part move="pop" at={0.4}>
        <text x={320} y={208} fontSize={long ? (tall ? 50 : 60) : tall ? 66 : 78} fill={CREAM}>
          {name}
        </text>
      </Part>
      {soon && (
        <Part move="rise" at={1}>
          <rect x={194} y={244} width={252} height={56} rx={28} fill={ORANGE} />
          <text x={320} y={282} fontSize={30} fill={BROWN}>
            {soon}
          </text>
        </Part>
      )}
    </>
  );
}

/** The video's words: one line for each shot, and the café's name. */
export interface FilmWords {
  lines: string[];
  brand: string;
}

/** A shot's line, in two rows on an upright screen. */
function Line({ text, colour, tall }: { text: string; colour: string; tall: boolean }) {
  const words = text.split(" ");
  const half = Math.ceil(words.length / 2);
  const rows = tall ? [words.slice(0, half).join(" "), words.slice(half).join(" ")] : [text];
  return (
    <Part move="rise" at={0.5}>
      <text x={320} y={328} fontSize={36} fill={colour}>
        {rows.map((row, i) => (
          <tspan key={row} x={320} dy={i * 50}>
            {row}
          </tspan>
        ))}
      </text>
    </Part>
  );
}

/** The whole video, for a wide screen or an upright phone (`tall`). */
export function Film({ words, tall = false }: { words: FilmWords; tall?: boolean }) {
  const shots = [
    { drawing: <BeanShot />, colour: BROWN },
    { drawing: <CupShot />, colour: CREAM },
    { drawing: <StreetShot />, colour: CREAM },
  ];
  return (
    <svg viewBox={tall ? "150 -178 340 716" : "0 0 640 360"} className="mf-film" aria-hidden="true">
      {shots.map(({ drawing, colour }, i) => (
        <g key={i} className="mf-shot" style={{ "--shot": i } as CSSProperties}>
          {drawing}
          <Line text={words.lines[i]} colour={colour} tall={tall} />
        </g>
      ))}
      <g className="mf-shot" style={{ "--shot": 3 } as CSSProperties}>
        <BrandShot name={words.brand} soon={words.lines[3]} tall={tall} />
      </g>
    </svg>
  );
}

/** The four shots as pencil drawings, in order, each over its line. */
export function PencilShots({ words }: { words: FilmWords }) {
  const drawings = [<BeanShot key={0} />, <CupShot key={1} />, <StreetShot key={2} />, <BrandShot key={3} name={words.brand} />];
  return drawings.map((drawing, i) => (
    <div key={i} className="mf-sheet" style={{ "--n": i } as CSSProperties}>
      <svg viewBox="0 22 640 280" className="mf-pencil" aria-hidden="true">
        {drawing}
      </svg>
      <p>{words.lines[i]}</p>
    </div>
  ));
}

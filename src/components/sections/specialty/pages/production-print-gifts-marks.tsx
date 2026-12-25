/**
 * What Print & Gifts' sections share: the six example clients' marks, their printed pattern, a
 * cardboard box in 3D, and NO TIME's own pieces. A section sets its client's colours: `--a` and `--b`
 * for the mark, `--ink` for the name beside it. The marks are invented and belong to no brand.
 */
import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Each mark is two shapes on a 100×100 sheet, the first in `--a`, the second in `--b`. */
const MARKS = {
  branch: ["M8 8H48V48H8ZM54 54H94V94H54Z", "M54 48V8A40 40 0 0 1 94 48ZM8 54H48V94A40 40 0 0 1 8 54Z"],
  skincare: ["M48 92C4 78 4 30 20 8C48 24 56 56 48 92Z", "M54 92C54 58 66 34 92 28C98 62 82 86 54 92Z"],
  star: ["M50 4L63 37L96 50L63 63L50 96L37 63L4 50L37 37Z", "M50 40a10 10 0 1 1 0 20a10 10 0 1 1 0-20Z"],
  crew: ["M10 10H40L70 50L40 90H10L40 50Z", "M54 10H68L96 50L68 90H54L82 50Z"],
  property: ["M10 94V44L36 28V94ZM74 94V52L92 62V94Z", "M42 94V6L68 24V94Z"],
  company: [ring(36), ring(64)],
};
export type Client = keyof typeof MARKS;

/** A ring around (x, 50), as an outline with its hole. */
function ring(x: number) {
  const circle = (r: number, sweep: number) => `M${x - r} 50a${r} ${r} 0 1 ${sweep} ${2 * r} 0a${r} ${r} 0 1 ${sweep} ${-2 * r} 0Z`;
  return circle(31, 1) + circle(18, 0);
}

/** A client's mark, as tall as `em` says. */
export function Mark({ client, fills = ["var(--a)", "var(--b)"], children }: { client: Client; fills?: [string, string]; children?: ReactNode }) {
  return (
    <svg viewBox="0 0 100 100" className="pm-mark" aria-hidden="true">
      {children}
      {MARKS[client].map((d, i) => (
        <path key={d} d={d} fill={fills[i]} />
      ))}
    </svg>
  );
}

/** The mark and the client's name, side by side or one over the other. */
export function Logo({ client, name, tall, className }: { client: Client; name: string; tall?: boolean; className?: string }) {
  return (
    <span className={cn("pm-logo", tall && "pm-tall", className)}>
      <Mark client={client} />
      <b>{name}</b>
    </span>
  );
}

interface PatternProps {
  /** Squares across and down. */
  size: [columns: number, rows: number];
  colours: string[];
  /** Another number, another arrangement. */
  seed?: number;
}

/** A sheet of quarter circles and triangles in a client's colours, one path per colour, so it prints sharp at any size. */
export function Pattern({ size: [columns, rows], colours, seed = 1 }: PatternProps) {
  const squares = colours.map(() => "");
  const shapes = colours.map(() => "");
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < columns; x++) {
      const turn = (y * 7 + x * 5 + seed + y * x * 3) % 16;
      const under = (turn + x) % colours.length;
      const other = (turn + x + 1 + (y % 2)) % colours.length;
      const over = other === under ? (under + 1) % colours.length : other;
      squares[under] += `M${x} ${y}h1.01v1.01h-1.01z`;
      shapes[over] += [`M${x} ${y}h1a1 1 0 0 1-1 1z`, `M${x + 1} ${y + 1}h-1a1 1 0 0 1 1-1z`, `M${x} ${y}l1 1h-1z`, `M${x + 1} ${y}v1h-1z`][turn % 4];
    }
  return (
    <svg viewBox={`0 0 ${columns} ${rows}`} preserveAspectRatio="xMidYMin slice" className="pm-pattern" aria-hidden="true">
      {[squares, shapes].flatMap((layer, i) => layer.map((d, colour) => d && <path key={`${i}${colour}`} d={d} fill={colours[colour]} />))}
    </svg>
  );
}

interface CartonProps {
  /** Width, height and depth, in the scene's own pixels. */
  size: [width: number, height: number, depth: number];
  front: ReactNode;
  side: ReactNode;
  /** The closed lid; without it the box stands open. */
  top?: ReactNode;
  /** What goes in: it is seen between the back walls and the front. */
  children?: ReactNode;
  className?: string;
}

/** A standing box in CSS 3D, turned towards the reader: its back walls, what is in it, then its front. */
export function Carton({ size: [width, height, depth], front, side, top, children, className }: CartonProps) {
  return (
    <div className={cn("pm-carton", className)} style={{ "--bw": width, "--bh": height, "--bd": depth } as CSSProperties}>
      <div className="pm-solid">
        <i className="pm-back" />
        <i className="pm-far" />
      </div>
      {children}
      <div className="pm-solid">
        <div className="pm-front">{front}</div>
        <div className="pm-side">{side}</div>
        {top && <div className="pm-top">{top}</div>}
      </div>
    </div>
  );
}

/** Real pieces NO TIME made, under one label: the only pictures here that carry it. */
export function OurPieces({ photos, alt, label, sizes }: { photos: string[]; alt: string; label: string; sizes: string }) {
  return (
    <figure className="pm-ours">
      <div>
        {photos.map((src, i) => (
          <span key={src}>
            <Image src={src} alt={i === 0 ? alt : ""} fill sizes={sizes} />
          </span>
        ))}
      </div>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

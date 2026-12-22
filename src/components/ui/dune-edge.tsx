/**
 * The dune curve where one ground meets the next. It sits on the top edge of a section and is
 * filled with that section's ground, so the section seems to rise over the one above it.
 * Shapes come from the prototype; they are never mirrored.
 */
import { cn } from "@/lib/cn";

const shapes = {
  /** The footer's top edge (viewBox 1440×60). */
  rise: { viewBox: "0 0 1440 60", d: "M0,60 L0,34 C260,4 560,52 860,24 C1110,2 1300,30 1440,14 L1440,60 Z" },
  /** The mega menu's bottom edge (viewBox 1440×40), hanging below a panel. */
  hang: { viewBox: "0 0 1440 40", d: "M0,0 L1440,0 L1440,14 C1190,40 1010,6 720,22 C430,38 220,8 0,26 Z" },
  /** The Home sections' top edges (viewBox 1440×120), each a different swell. */
  swell: { viewBox: "0 0 1440 120", d: "M0,120 L0,78 C300,26 560,84 860,46 C1120,16 1300,74 1440,52 L1440,120 Z" },
  ripple: { viewBox: "0 0 1440 120", d: "M0,120 L0,40 C260,92 520,20 800,62 C1060,98 1250,30 1440,70 L1440,120 Z" },
  crest: { viewBox: "0 0 1440 120", d: "M0,120 L0,64 C220,18 430,96 720,58 C1010,22 1190,92 1440,44 L1440,120 Z" },
  drift: { viewBox: "0 0 1440 120", d: "M0,120 L0,72 C280,22 600,92 900,52 C1140,22 1300,66 1440,40 L1440,120 Z" },
} as const;

export type DuneShape = keyof typeof shapes;

export function DuneEdge({ shape = "rise", className }: { shape?: DuneShape; className?: string }) {
  const { viewBox, d } = shapes[shape];
  return (
    <svg viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 block w-full fill-current", className)}>
      <path d={d} />
    </svg>
  );
}

/**
 * The dune on top of a long page section: 120px tall on the 1440 board (scaled with the board's
 * --u, so it shrinks with a short screen too), and on phones the prototype's 34px crest when `phone` is set. It is filled
 * with the section's own `ground`. `over` lifts the desktop dune above a raised section before
 * it (the showcase), as the prototype's journey dune does.
 */
export function SectionDune({ shape, ground, phone = false, over = false }: { shape: DuneShape; ground: "ivory" | "champagne"; phone?: boolean; over?: boolean }) {
  const fill = ground === "ivory" ? "text-ivory" : "text-champagne";
  return (
    <>
      <DuneEdge shape={shape} className={cn(over ? "z-[3]" : "z-[1]", "hidden lg:-top-[calc(119*var(--u))] lg:block lg:h-[calc(120*var(--u))]", fill)} />
      {phone && <DuneEdge shape="crest" className={cn("-top-[33px] z-[1] h-[34px] lg:hidden", fill)} />}
    </>
  );
}

/**
 * The dune on the lower edge of a section, filled with the next section's `ground`, so the next
 * section seems to rise into this one (the About boards' edges): 60px on the 1440 board, scaled
 * with it, and 34px on phones.
 */
export function NextDune({ ground }: { ground: "ivory" | "champagne" }) {
  return <DuneEdge shape="crest" className={cn("-bottom-px z-[3] h-[34px] lg:h-[calc(60*var(--u))]", ground === "ivory" ? "text-ivory" : "text-champagne")} />;
}

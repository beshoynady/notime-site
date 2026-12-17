/**
 * The dune curve where one ground meets the next. It sits on the top edge of a section and is
 * filled with that section's ground, so the section seems to rise over the one above it.
 * Shapes come from the prototype (footer and mega menu); they are never mirrored.
 */
import { cn } from "@/lib/cn";

const shapes = {
  /** The footer's top edge (viewBox 1440×60). */
  rise: { viewBox: "0 0 1440 60", d: "M0,60 L0,34 C260,4 560,52 860,24 C1110,2 1300,30 1440,14 L1440,60 Z" },
  /** The mega menu's bottom edge (viewBox 1440×40), hanging below a panel. */
  hang: { viewBox: "0 0 1440 40", d: "M0,0 L1440,0 L1440,14 C1190,40 1010,6 720,22 C430,38 220,8 0,26 Z" },
} as const;

export function DuneEdge({ shape = "rise", className }: { shape?: keyof typeof shapes; className?: string }) {
  const { viewBox, d } = shapes[shape];
  return (
    <svg viewBox={viewBox} preserveAspectRatio="none" aria-hidden="true" className={cn("pointer-events-none absolute inset-x-0 block w-full fill-current", className)}>
      <path d={d} />
    </svg>
  );
}

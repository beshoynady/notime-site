/** The invented marks of the clients in Marketing's sections: a shop, a restaurant and a desert tour company. */
import { cn } from "@/lib/cn";

/** The shop's two lines, two steps climbing, in a 100×100 space. */
export function MarkLines() {
  return (
    <g className="mk-lines">
      <path d="M14 86V58H42V30H86" pathLength={100} />
      <path d="M42 86H70V58H86" pathLength={100} />
    </g>
  );
}

/** The shop's mark as a picture, as tall as the text around it unless its class sizes it. */
export function Mark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={cn("mk-mark", className)} aria-hidden="true">
      <MarkLines />
    </svg>
  );
}

/** The restaurant's mark: a covered dish. */
export function DishMark() {
  return (
    <svg viewBox="0 0 100 100" className="mk-mark" fill="none" stroke="currentColor" strokeWidth={8} strokeLinecap="round" aria-hidden="true">
      <path d="M14 72h72M22 60a28 28 0 0 1 56 0zM50 32v-8" strokeLinejoin="round" />
    </svg>
  );
}

/** The tour company's mark: a sun over two dunes. */
export function DuneMark() {
  return (
    <svg viewBox="0 0 100 100" className="mk-mark" fill="currentColor" aria-hidden="true">
      <circle cx={68} cy={26} r={15} />
      <path d="M2 86C22 38 44 40 60 62C72 46 86 56 98 86z" />
    </svg>
  );
}

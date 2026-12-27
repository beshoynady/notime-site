"use client";

/** Heritage hospitality's photos in a row that scrolls sideways, with two buttons beside the title. */
import { useRef, type ReactNode } from "react";
import { ChevronIcon } from "@/components/ui/icons";
import { ScrollRail } from "@/components/ui/scroll-rail";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** How far one press moves the row, in px: about one photo. */
const STEP = 460;

/** The names screen readers get for the row and its two buttons. */
interface RailLabels {
  row: string;
  previous: string;
  next: string;
}

/** `title` stands beside the buttons; `children` are the photos. The page's server part passes the `labels`. */
export function HeritageRail({ title, labels, children }: { title: ReactNode; labels: RailLabels; children: ReactNode }) {
  const rail = useRef<HTMLDivElement>(null);

  /** Moves the row on (1) or back (-1) in the reading direction. */
  const move = (way: 1 | -1) => {
    const row = rail.current;
    if (!row) return;
    const reading = row.matches(":dir(rtl)") ? -1 : 1;
    row.scrollBy({ left: way * reading * STEP, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  };

  return (
    <>
      <div className="wk-box wk-rail-head">
        {title}
        <div className="wk-arrows">
          <button type="button" aria-label={labels.previous} onClick={() => move(-1)}>
            <ChevronIcon size={18} className="rotate-90 rtl:-rotate-90" />
          </button>
          <button type="button" aria-label={labels.next} onClick={() => move(1)}>
            <ChevronIcon size={18} className="-rotate-90 rtl:rotate-90" />
          </button>
        </div>
      </div>
      <ScrollRail ref={rail} className="wk-rail" label={labels.row}>
        {children}
      </ScrollRail>
    </>
  );
}

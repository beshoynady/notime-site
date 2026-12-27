"use client";

/**
 * Everything on Work that moves: the hero (its headline, film and shadow) and each section's
 * pictures, which arrive once as it scrolls into view (work.css). Under reduced motion the hero
 * stands still and the pictures are in place.
 */
import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/components/motion/gsap";
import { pauseLoopsOffscreen, startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { raiseHeadline } from "./hero-headline";

export function WorkMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const title = el?.querySelector<HTMLElement>(".wk-say h1");
      if (!el || !title || prefersReducedMotion()) return;
      const dropHeadline = raiseHeadline(title);
      const restartLoops = pauseLoopsOffscreen(el);
      const stopArrivals = startBoardMotion(el, "top 85%");
      return () => {
        dropHeadline();
        restartLoops();
        stopArrivals();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="work board">
      {children}
    </div>
  );
}

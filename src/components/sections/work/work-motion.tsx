"use client";

/**
 * Everything on Work that moves: the hero's ring of photos, and each section's pictures, which
 * arrive once as it scrolls into view (work.css). The words are always there. Under reduced motion
 * the ring stands open and the pictures are in place.
 */
import { useRef, type ReactNode } from "react";
import { useGSAP } from "@/components/motion/gsap";
import { pauseLoopsOffscreen, startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { startPhotoRing } from "./photo-ring";

export function WorkMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const hero = el?.querySelector<HTMLElement>(".wk-hero");
      if (!el || !hero) return;
      const still = prefersReducedMotion();
      const stopRing = startPhotoRing(hero, still);
      if (still) return stopRing;
      const restartLoops = pauseLoopsOffscreen(el);
      const stopArrivals = startBoardMotion(el, "top 85%");
      return () => {
        stopRing();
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

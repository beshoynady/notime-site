"use client";

/**
 * The Contact page's scroll motion (GSAP + ScrollTrigger, desktop only, none under reduced motion):
 * the steps and FAQ sections reveal once well in view, as on Home and About. The hero rises in
 * with CSS alone, and the brief's own motion (steps, preview glow, stamp) is CSS too.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function ContactMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();
      mm.add("(min-width: 1024px)", () => startBoardMotion(el));
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="contact board">
      {children}
    </div>
  );
}

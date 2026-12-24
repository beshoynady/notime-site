"use client";

/** The Work page's scroll motion: from 1024px its sections reveal as Home's do (GSAP; none under reduced motion). */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function WorkMotion({ children }: { children: ReactNode }) {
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
    <div ref={root} className="home board">
      {children}
    </div>
  );
}

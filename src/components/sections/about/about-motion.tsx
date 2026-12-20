"use client";

/**
 * Everything on About that scroll drives (GSAP + ScrollTrigger; desktop only, and nothing under
 * reduced motion, which keeps the final state):
 * - sections marked `data-reveal` reveal once well in view, and `data-loop` sections pause their
 *   loops while off screen (shared with Home);
 * - the process line draws itself as the steps scroll through, and undraws on the way back.
 * The hero's NO and the ring are CSS loops (about.css); they need no script.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { pauseLoopsOffscreen, revealSections } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function AboutMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        el.dataset.motion = "";
        const unreveal = revealSections(el);
        pauseLoopsOffscreen(el);

        gsap.fromTo(
          ".ab-steps path",
          { strokeDashoffset: 1 },
          { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".ab-steps", start: "top 85%", end: "bottom 55%", scrub: 0.6 } },
        );

        return () => {
          delete el.dataset.motion;
          unreveal();
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="about board">
      {children}
    </div>
  );
}

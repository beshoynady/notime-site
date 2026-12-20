"use client";

/**
 * Everything on About that scroll drives (GSAP + ScrollTrigger; desktop only, and nothing under
 * reduced motion, which keeps the final state):
 * - sections marked `data-reveal` reveal once well in view, and `data-loop` sections pause their
 *   loops while off screen (shared with Home);
 * - the hero's logo trails the text as the hero scrolls away, sinking back;
 * - the process line draws itself as the steps scroll through, and undraws on the way back.
 * The logo's float and sway and the ring are CSS loops (about.css); they need no script.
 */
import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/components/motion/gsap";
import { pauseLoopsOffscreen, startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function AboutMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const restartLoops = pauseLoopsOffscreen(el);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const stopBoardMotion = startBoardMotion(el);

        // The hero's logo sinks back as the hero scrolls off: it trails the text, for depth.
        gsap.to(".ab-logo", {
          yPercent: 22,
          scale: 0.9,
          ease: "none",
          scrollTrigger: { trigger: ".ab-hero", start: "top top", end: "bottom top", scrub: true },
        });

        // Starts undrawn from about.css (so it never flashes drawn before this runs).
        gsap.to(".ab-steps path", { strokeDashoffset: 0, ease: "none", scrollTrigger: { trigger: ".ab-steps", start: "top 85%", end: "bottom 55%", scrub: 0.6 } });

        return stopBoardMotion;
      });

      return () => {
        mm.revert();
        restartLoops();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="about board">
      {children}
    </div>
  );
}

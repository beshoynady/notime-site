"use client";

/**
 * Everything on a specialty page that scroll drives (GSAP + ScrollTrigger; nothing under reduced
 * motion, which keeps the final state):
 * - on desktop, sections marked `data-reveal` reveal once well in view, as on Home and About;
 * - at every width, "the way": its steps wait, then arrive one after another once the line is well
 *   in view (D314);
 * - the endless loops of the hero's film and the services' stage rest while each is off screen.
 */
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { pauseLoopsOffscreen, startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { hashTarget } from "@/lib/hash-target";

/** How far up the screen the line of "the way" comes before its steps start (a share of the height). */
const STEPS_LINE = 0.7;

/**
 * Holds the steps of "the way" back, then lets them arrive in turn, once, when their line is well in
 * view (specialty.css plays it). A visitor who is already there when the script starts keeps the
 * steps they are reading. Returns a cleanup that shows them all.
 */
function playSteps(line: HTMLElement): () => void {
  if (line.getBoundingClientRect().top > window.innerHeight * STEPS_LINE) {
    line.dataset.steps = "wait";
    ScrollTrigger.create({ trigger: line, start: `top ${STEPS_LINE * 100}%`, once: true, onEnter: () => (line.dataset.steps = "play") });
  }
  return () => delete line.dataset.steps;
}

export function SpecialtyMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const line = el.querySelector<HTMLElement>("[data-way]");
      const showSteps = line && playSteps(line);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => startBoardMotion(el));

      // The motion can change the page's height, so a page opened at a #service lands there again.
      // (Native, as the browser's own landing: Lenis is not ready this early on a fresh load.)
      hashTarget()?.scrollIntoView();

      const wakeLoops = Array.from(el.querySelectorAll<HTMLElement>(".sp-hero, .sp-stage"), (part) => pauseLoopsOffscreen(part));

      return () => {
        showSteps?.();
        wakeLoops.forEach((wake) => wake());
        mm.revert();
      };
    },
    { scope: root },
  );

  return (
    <div ref={root} className="specialty board">
      {children}
    </div>
  );
}

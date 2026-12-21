"use client";

/**
 * Everything on a specialty page that scroll drives (GSAP + ScrollTrigger; nothing under reduced
 * motion, which keeps the final state):
 * - on desktop, sections marked `data-reveal` reveal once well in view, as on Home and About;
 * - at every width, the services story (D209): it marks the story `data-pin`, which holds the
 *   frames (CSS sticky), then tracks the current service as the texts cross the reading line:
 *   that text is `is-on` (the others dim), the frames before it are `is-past` (they step back),
 *   and the rail fills to the line. Frames that are out of sight pause their loops.
 * The story grows the page with its own content, so the footer is never clipped.
 */
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/**
 * Holds the story and keeps its state in step with the scroll. `line` is the reading line, as a
 * share of the screen height from the top. On phones the frames count too: a frame reaching the
 * line makes its service current even before its text arrives. Returns a cleanup.
 */
function trackStory(story: HTMLElement, line: number, framesCount: boolean): () => void {
  const texts = Array.from(story.querySelectorAll<HTMLElement>("[data-story-text]"));
  const frames = Array.from(story.querySelectorAll<HTMLElement>("[data-story-frame]"));
  const at = `top ${line * 100}%`;
  let inView = false;

  // One trigger per text (and per frame on phones): active once it has crossed the line.
  const crossed = (els: HTMLElement[]) => els.map((trigger) => ScrollTrigger.create({ trigger, start: at, end: "max", onToggle: update }));
  let textMarks: ScrollTrigger[] = [];
  let frameMarks: ScrollTrigger[] = [];

  /** Marks the current service: the last one whose text (or frame) has crossed the line. */
  function update() {
    const last = (marks: ScrollTrigger[]) => marks.reduce((found, mark, i) => (mark.isActive ? i : found), 0);
    const current = Math.max(last(textMarks), last(frameMarks));
    texts.forEach((text, i) => text.classList.toggle("is-on", i === current));
    frames.forEach((frame, i) => {
      frame.classList.toggle("is-past", i < current);
      // Only the current frame is in sight; the rest rest (globals.css pauses `.is-off` loops).
      frame.classList.toggle("is-off", !inView || i !== current);
    });
  }

  story.dataset.pin = "";
  textMarks = crossed(texts);
  if (framesCount) frameMarks = crossed(frames);
  ScrollTrigger.create({
    trigger: story,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => {
      inView = self.isActive;
      update();
    },
  });
  // The rail fills from the first stop to the last as the story passes the line.
  gsap.fromTo(
    story.querySelector(".sp-rail b"),
    { scaleY: 0 },
    { scaleY: 1, ease: "none", scrollTrigger: { trigger: story, start: at, end: `bottom ${line * 100}%`, scrub: true } },
  );
  // The page is taller now that the story holds: measure again.
  ScrollTrigger.refresh();
  update();

  return () => {
    delete story.dataset.pin;
    texts.forEach((text) => text.classList.remove("is-on"));
    frames.forEach((frame) => frame.classList.remove("is-past", "is-off"));
  };
}

export function SpecialtyMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      const story = el?.querySelector<HTMLElement>("[data-story]");
      if (!el || !story || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const stopBoardMotion = startBoardMotion(el);
        const stopStory = trackStory(story, 0.55, false);
        return () => {
          stopStory();
          stopBoardMotion();
        };
      });
      mm.add("(max-width: 1023.98px)", () => trackStory(story, 0.62, true));

      // Holding the story changes its height, so a page opened at a #service lands there again.
      const target = location.hash ? el.querySelector(`[id="${CSS.escape(decodeURIComponent(location.hash.slice(1)))}"]`) : null;
      target?.scrollIntoView();

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="specialty board">
      {children}
    </div>
  );
}

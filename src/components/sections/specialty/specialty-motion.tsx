"use client";

/**
 * Everything on a specialty page that scroll drives (GSAP + ScrollTrigger; nothing under reduced
 * motion, which keeps the final state):
 * - on desktop, sections marked `data-reveal` reveal once well in view, as on Home and About;
 * - at every width, "the way": its steps wait, then arrive one after another once the line is well
 *   in view (D314);
 * - at every width, the services story (D209): it marks the story `data-pin`, which holds the
 *   frames (CSS sticky), then tracks the current service as the texts cross the reading line:
 *   that text is `is-on` (the others dim), the frames before it are `is-past` (they step back),
 *   and the rail fills to the line. Frames that are out of sight pause their loops;
 * - the hero film's endless loops (a scene that floats on) rest while it is off screen.
 * The story grows the page with its own content, so the footer is never clipped.
 */
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { syncSvgLoops } from "@/components/motion/loops";
import { pauseLoopsOffscreen, startBoardMotion } from "@/components/motion/section-motion";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { hashTarget } from "@/lib/hash-target";

/**
 * Rests a frame out of sight or wakes it. CSS and SVG loops follow its `.is-off` (globals.css,
 * syncSvgLoops). A video does not: the frames are stacked, so it stays "in view" for its own
 * observer, and the story pauses it here, playing it again only if it was playing.
 */
function restFrame(frame: HTMLElement, off: boolean, held: WeakSet<HTMLVideoElement>) {
  frame.classList.toggle("is-off", off);
  syncSvgLoops(frame);
  const video = frame.querySelector("video");
  if (!video) return;
  if (off && !video.paused) {
    video.pause();
    held.add(video);
  } else if (!off && held.delete(video)) video.play().catch(() => {});
}

/**
 * Brings a held frame back into sight when keyboard focus lands on a control it hides: going back
 * with Shift+Tab reaches frames that sit under the current one, or under the header, and the
 * browser does not scroll to a sticky box (WCAG 2.4.11). The page scrolls to the frame's own place
 * in the story, just under the header, which also makes its service the current one.
 */
function revealFocused(event: FocusEvent) {
  const target = event.target as HTMLElement;
  const frame = target.closest<HTMLElement>("[data-story-frame]");
  if (!frame) return;
  // After the browser's own focus scroll, so only a control that is still covered moves the page.
  // Above the header's clearance counts as covered: going back up brings the header back over it.
  requestAnimationFrame(() => {
    const clear = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const box = target.getBoundingClientRect();
    const seen = document.elementFromPoint(box.left + box.width / 2, box.top + box.height / 2);
    if (box.top >= clear && seen && target.contains(seen)) return;
    frame.style.position = "relative"; // its place in the story while not held
    const top = frame.getBoundingClientRect().top + window.scrollY;
    frame.style.position = "";
    window.scrollTo({ top: top - clear, behavior: "instant" });
  });
}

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
  const held = new WeakSet<HTMLVideoElement>();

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
      // Only the current frame is in sight; the others rest.
      restFrame(frame, !inView || i !== current, held);
    });
  }

  story.dataset.pin = "";
  story.addEventListener("focusin", revealFocused);
  // A video its own observer starts behind the current frame goes straight back to rest.
  const unguard = frames.map((frame) => {
    const video = frame.querySelector("video");
    const guard = () => frame.classList.contains("is-off") && restFrame(frame, true, held);
    video?.addEventListener("playing", guard);
    return () => video?.removeEventListener("playing", guard);
  });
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
    story.removeEventListener("focusin", revealFocused);
    texts.forEach((text) => text.classList.remove("is-on"));
    unguard.forEach((stop) => stop());
    frames.forEach((frame) => {
      frame.classList.remove("is-past");
      restFrame(frame, false, held);
    });
  };
}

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
      // The shared story, on a page that has it (a page with its own stage layout has none).
      const story = el.querySelector<HTMLElement>("[data-story]");
      const line = el.querySelector<HTMLElement>("[data-way]");
      const showSteps = line && playSteps(line);
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        const stopBoardMotion = startBoardMotion(el);
        const stopStory = story ? trackStory(story, 0.55, false) : undefined;
        return () => {
          stopStory?.();
          stopBoardMotion();
        };
      });
      if (story) mm.add("(max-width: 1023.98px)", () => trackStory(story, 0.62, true));

      // Holding the story changes its height, so a page opened at a #service lands there again.
      // (Native, as the browser's own landing: Lenis is not ready this early on a fresh load.)
      hashTarget()?.scrollIntoView();

      // The hero's loops, and a stage's (the story rests its own frames as they are held).
      const parts = [el.querySelector<HTMLElement>(".sp-hero"), story ? null : el.querySelector<HTMLElement>(".sp-stage")];
      const wakeLoops = parts.flatMap((part) => (part ? [pauseLoopsOffscreen(part)] : []));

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

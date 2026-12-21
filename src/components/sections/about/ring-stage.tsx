"use client";

/**
 * The ring's stage. When a card gets keyboard focus, the ring turns the short way round until that
 * card faces front (WCAG 2.4.7, 2.4.11: a focused card is never behind another or turned away).
 * The ring and its centre are CSS loops (about.css), so this seeks them rather than adding a second
 * animation; focus already holds them still. Under reduced motion the loops are off, and the angle
 * is set at once, with no movement.
 */
import type { FocusEvent, ReactNode } from "react";
import { useEffect, useRef } from "react";
import { gsap } from "@/components/motion/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** The signed time from `from` to `to` on a loop of `length`, the short way round (within ±length/2). */
function shortestDelta(from: number, to: number, length: number) {
  const delta = (to - from) % length;
  if (delta > length / 2) return delta - length;
  if (delta < -length / 2) return delta + length;
  return delta;
}

export function RingStage({ children }: { children: ReactNode }) {
  // The loops' playhead while a turn runs; GSAP tweens it.
  const playhead = useRef({ time: 0 });
  useEffect(() => () => void gsap.killTweensOf(playhead.current), []);

  /** Brings the keyboard-focused card to the front. */
  const faceCard = (e: FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const card = target.closest<HTMLElement>(".ab-card");
    if (!card || !target.matches(":focus-visible")) return;
    const ring = e.currentTarget.querySelector<HTMLElement>(".ab-ring-r")!;
    const core = e.currentTarget.querySelector<HTMLElement>(".ab-core")!;
    const angle = parseFloat(card.style.getPropertyValue("--a"));

    if (prefersReducedMotion()) {
      ring.style.transform = `rotateY(${-angle}deg)`;
      core.style.transform = `rotateY(${angle}deg)`;
      return;
    }

    // Both loops share one clock. The ring turns rotateY(-360deg × --dir) over a loop, so the card
    // faces front at this point of it.
    const loops = [...ring.getAnimations(), ...core.getAnimations()];
    const length = Number(loops[0].effect!.getComputedTiming().duration);
    const rtl = Number(getComputedStyle(ring).getPropertyValue("--dir")) < 0;
    const at = ((rtl ? 360 - angle : angle) / 360) * length;
    // One loop ahead, so a turn backwards never runs before the loop's start.
    const from = (Number(loops[0].currentTime) % length) + length;

    gsap.killTweensOf(playhead.current);
    playhead.current.time = from;
    gsap.to(playhead.current, {
      time: from + shortestDelta(from, at, length),
      duration: 0.7,
      ease: "power3.out",
      onUpdate: () => loops.forEach((loop) => (loop.currentTime = playhead.current.time)),
    });
  };

  return (
    <div className="ab-stage" onFocus={faceCard}>
      {children}
    </div>
  );
}

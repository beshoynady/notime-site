"use client";

/**
 * The ring's stage. When a card gets keyboard focus, the ring turns the short way round until that
 * card faces front (WCAG 2.4.7, 2.4.11: a focused card is never behind another or turned away).
 * The ring and its centre are CSS loops (about.css), so this seeks them rather than adding a second
 * animation; focus already holds them still. Under reduced motion the loops are off, and the angle
 * is set at once, with no movement.
 */
import type { FocusEvent, ReactNode } from "react";
import { useRef } from "react";

/** The ring's loop length in ms (`ab-ring` and `ab-core` in about.css). */
const LOOP_MS = 54_000;
/** How long the turn to a focused card takes. */
const TURN_MS = 700;

export function RingStage({ children }: { children: ReactNode }) {
  const turn = useRef(0);

  /** Brings the focused card to the front. */
  const faceCard = (e: FocusEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement;
    const card = target.closest<HTMLElement>(".ab-card");
    const ring = e.currentTarget.querySelector<HTMLElement>(".ab-ring-r");
    const core = e.currentTarget.querySelector<HTMLElement>(".ab-core");
    if (!card || !ring || !core || !target.matches(":focus-visible")) return;
    const angle = parseFloat(card.style.getPropertyValue("--a"));
    const loops = [...ring.getAnimations(), ...core.getAnimations()];

    if (!loops.length) {
      ring.style.transform = `rotateY(${-angle}deg)`;
      core.style.transform = `rotateY(${angle}deg)`;
      return;
    }

    // The ring turns rotateY(-360deg × --dir) over the loop, so a card faces front at this point
    // of it (both loops share one clock).
    const rtl = getComputedStyle(ring).getPropertyValue("--dir").trim() === "-1";
    const at = ((rtl ? 360 - angle : angle) / 360) * LOOP_MS;
    // One loop ahead, so a turn backwards never runs before the loop's start.
    const from = (Number(loops[0].currentTime) % LOOP_MS) + LOOP_MS;
    const delta = ((((at - from) % LOOP_MS) + 1.5 * LOOP_MS) % LOOP_MS) - LOOP_MS / 2;
    const start = performance.now();

    cancelAnimationFrame(turn.current);
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / TURN_MS);
      const eased = 1 - (1 - t) ** 3;
      loops.forEach((loop) => (loop.currentTime = from + delta * eased));
      if (t < 1) turn.current = requestAnimationFrame(step);
    };
    turn.current = requestAnimationFrame(step);
  };

  return (
    <div className="ab-stage" onFocus={faceCard}>
      {children}
    </div>
  );
}

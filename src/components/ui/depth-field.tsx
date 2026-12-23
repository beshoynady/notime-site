"use client";

/**
 * A box whose layers move at different depths (D295). It sets two CSS variables on itself, `--dx`
 * and `--dy`, each from −1 to 1: on a screen with a fine pointer they follow the pointer around
 * the box's centre while it is on screen; on touch screens scrolling the box through the screen
 * moves `--dy` instead. With `drift`, `--sy` follows the scroll (−1 as the box enters at the
 * bottom, 1 as it leaves at the top), for grounds that drift as the page moves. The layers read them in CSS, as `translate`, each by
 * its own depth (the `depth-layer` utility in globals.css: `--z` is its most movement, in px).
 * GSAP eases the variables with `quickTo`, so a layer never has a second tool moving it. Under
 * reduced motion nothing is set, so every layer rests in place, and a pause button (`data-paused`
 * on a box around it) holds the pointer and the touch-scroll movement too.
 */
import { useRef, type ComponentProps } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

/** Pointer values are held to −1…1. */
const clamp = gsap.utils.clamp(-1, 1);

/** `drift` turns on `--sy`, for grounds that drift with the scroll (frames leave it off). */
export function DepthField({ drift = false, className, children, ...rest }: ComponentProps<"div"> & { drift?: boolean }) {
  const box = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const el = box.current;
    if (!el || prefersReducedMotion()) return;
    const ease = { duration: 0.9, ease: "power3" };
    const toX = gsap.quickTo(el, "--dx", ease);
    const toY = gsap.quickTo(el, "--dy", ease);
    const toS = gsap.quickTo(el, "--sy", { duration: 0.6, ease: "power2" });
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    // Active while the box is on screen; useGSAP's context removes it.
    const inView = ScrollTrigger.create({
      trigger: el,
      start: "top bottom",
      end: "bottom top",
      onUpdate: ({ progress }) => {
        if (drift) toS(progress * 2 - 1);
        if (!finePointer && !el.closest("[data-paused]")) toY(progress * 2 - 1);
      },
    });
    if (!finePointer) return;

    /** The pointer's place around the box's centre, only while the box is on screen and not paused. */
    const follow = (e: PointerEvent) => {
      if (!inView.isActive || el.closest("[data-paused]")) return;
      const r = el.getBoundingClientRect();
      toX(clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2)));
      toY(clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2)));
    };
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  });

  return (
    <div ref={box} className={cn("depth-field", className)} {...rest}>
      {children}
    </div>
  );
}

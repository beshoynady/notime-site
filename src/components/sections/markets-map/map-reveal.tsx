"use client";

/**
 * The map's only client part. It holds the land, arcs and pins back, then plays them once the map
 * is well in view, and eases the sheet's tilt with the scroll (it leans back a little more as it
 * passes). The map itself (SVG, pins, labels) is rendered on the server and passed in. Reduced
 * motion skips all of it.
 */
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

export function MapReveal({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  // "pre" hides the land, arcs and pins; "on" lets the CSS play them.
  useGSAP(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    el.dataset.state = "pre";
    ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: () => (el.dataset.state = "on") });
    gsap.fromTo(el, { "--km-lean": "5deg" }, { "--km-lean": "-5deg", ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.8 } });
    return () => delete el.dataset.state;
  });

  return (
    <div ref={root} className={cn("km-map", className)} aria-hidden="true">
      {children}
    </div>
  );
}

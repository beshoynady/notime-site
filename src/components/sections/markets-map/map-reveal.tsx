"use client";

/**
 * The map's only client part: it holds the pins and arcs back, then plays them once the map is
 * well in view. The map itself (SVG, pins, labels) is rendered on the server and passed in.
 */
import { useRef, type ReactNode } from "react";
import { ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";

export function MapReveal({ className, children }: { className?: string; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  // "pre" hides the pins and arcs; "on" lets the CSS play them. Reduced motion skips both.
  useGSAP(() => {
    const el = root.current;
    if (!el || prefersReducedMotion()) return;
    el.dataset.state = "pre";
    ScrollTrigger.create({ trigger: el, start: "top 70%", once: true, onEnter: () => (el.dataset.state = "on") });
    return () => delete el.dataset.state;
  });

  return (
    <div ref={root} className={cn("km-map", className)} aria-hidden="true">
      {children}
    </div>
  );
}

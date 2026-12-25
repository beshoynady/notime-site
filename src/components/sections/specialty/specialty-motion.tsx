"use client";

/**
 * The page's frame. The endless loops of the hero's film and the services' stage rest while each is
 * off screen. Nothing else on the page moves with the scroll (D337); each scene plays itself.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { syncSvgLoops } from "@/components/motion/loops";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function SpecialtyMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!root.current || prefersReducedMotion()) return;
    const parts = root.current.querySelectorAll<HTMLElement>(":is(.sp-hero, .sp-stage) [data-loop]");
    /** Rests a part's loops (globals.css and its SVGs), or lets them run again. */
    const rest = (part: HTMLElement, off: boolean) => {
      part.classList.toggle("is-off", off);
      syncSvgLoops(part);
    };
    const watch = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) rest(target as HTMLElement, !isIntersecting);
    });
    parts.forEach((part) => watch.observe(part));
    return () => {
      watch.disconnect();
      parts.forEach((part) => rest(part, false));
    };
  }, []);

  return (
    <div ref={root} className="specialty board">
      {children}
    </div>
  );
}

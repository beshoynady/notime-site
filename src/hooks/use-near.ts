"use client";

import { useEffect, useState, type RefObject } from "react";

/** Calls `arrived` once, when the element first comes within `margin` of the screen. Returns the clean-up. */
export function whenNear(el: Element, margin: string, arrived: () => void): () => void {
  const approach = new IntersectionObserver(
    ([e]) => {
      if (!e.isIntersecting) return;
      approach.disconnect();
      arrived();
    },
    { rootMargin: `${margin} 0px` },
  );
  approach.observe(el);
  return () => approach.disconnect();
}

/**
 * True once the element has come within 300px of the screen, after which it stops watching: the
 * moment a video can start loading. Callers add their own rules on top (touch, reduced motion).
 */
export function useNear(ref: RefObject<Element | null>): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    if (ref.current) return whenNear(ref.current, "300px", () => setNear(true));
  }, [ref]);

  return near;
}

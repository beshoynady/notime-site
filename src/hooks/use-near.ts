"use client";

import { useEffect, useState, type RefObject } from "react";

/**
 * True once the element has come within 300px of the screen, after which it stops watching: the
 * moment a video can start loading. Callers add their own rules on top (touch, reduced motion).
 */
export function useNear(ref: RefObject<Element | null>): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const approach = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        approach.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    approach.observe(el);
    return () => approach.disconnect();
  }, [ref]);

  return near;
}

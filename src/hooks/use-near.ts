"use client";

import { useEffect, useState, type RefObject } from "react";
import { prefersReducedMotion } from "./use-reduced-motion";

interface NearOptions {
  /** Runs once, when the element first comes near. Keep it stable (useCallback). */
  onNear?: () => void;
  /** Under reduced motion, don't watch at all: the element never counts as near by itself. */
  skipReducedMotion?: boolean;
}

/**
 * True once the element has come within 300px of the screen, after which it stops watching: the
 * moment a video starts loading its file and poster.
 */
export function useNear(ref: RefObject<Element | null>, { onNear, skipReducedMotion = false }: NearOptions = {}): boolean {
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || (skipReducedMotion && prefersReducedMotion())) return;
    const approach = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        setNear(true);
        onNear?.();
        approach.disconnect();
      },
      { rootMargin: "300px 0px" },
    );
    approach.observe(el);
    return () => approach.disconnect();
  }, [ref, onNear, skipReducedMotion]);

  return near;
}

"use client";

/**
 * Smooth scrolling with Lenis, kept in step with ScrollTrigger: GSAP's ticker drives Lenis, and
 * every Lenis scroll updates ScrollTrigger. Lenis stays off under reduced motion, where the page
 * scrolls natively. Components stop and start it (open dialogs) through `useSmoothScroll()`.
 */
import Lenis from "lenis";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { gsap, ScrollTrigger } from "./gsap";

interface SmoothScrollApi {
  /** Freezes the page scroll (while a dialog is open). Calls nest: each stop needs its start. */
  stop(): void;
  /** Lets the page scroll again. */
  start(): void;
  /** Jumps or glides to a position, measuring the page first; falls back to native scrolling without Lenis. */
  scrollTo(top: number, opts?: { immediate?: boolean }): void;
}

const SmoothScrollContext = createContext<SmoothScrollApi | null>(null);

/** Provides the smooth-scroll API to the page. */
export function SmoothScroll({ children }: { children: ReactNode }) {
  const lenisRef = useRef<Lenis | null>(null);
  // How many dialogs hold the scroll; the page scrolls again when the last one lets go.
  const locks = useRef(0);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ autoRaf: false });
    lenisRef.current = lenis;
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  // One stable object: its methods read the current Lenis instance when called.
  const [api] = useState<SmoothScrollApi>(() => ({
    stop: () => {
      if (locks.current++ > 0) return;
      lenisRef.current?.stop();
      document.documentElement.style.overflow = "hidden";
    },
    start: () => {
      if (locks.current === 0 || --locks.current > 0) return;
      lenisRef.current?.start();
      document.documentElement.style.overflow = "";
    },
    scrollTo: (top, opts) => {
      const lenis = lenisRef.current;
      if (lenis) {
        // Measure first: Lenis clamps to the page height it last saw, which after a page change
        // is still the old page's, so a #section deep in a taller page would land short.
        lenis.resize();
        lenis.scrollTo(top, { immediate: opts?.immediate, force: true });
      } else window.scrollTo({ top, behavior: opts?.immediate || prefersReducedMotion() ? "auto" : "smooth" });
    },
  }));

  return <SmoothScrollContext.Provider value={api}>{children}</SmoothScrollContext.Provider>;
}

/** Native scrolling, used when there is no provider. */
const nativeScroll: SmoothScrollApi = { stop() {}, start() {}, scrollTo: (top) => window.scrollTo({ top }) };

/** The smooth-scroll API; outside the provider it falls back to native scrolling. */
export function useSmoothScroll(): SmoothScrollApi {
  return useContext(SmoothScrollContext) ?? nativeScroll;
}

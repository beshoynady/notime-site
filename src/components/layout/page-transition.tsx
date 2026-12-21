"use client";

/**
 * The page change from the canvas board "Page-transition": a champagne wave rises over the page
 * with the NOTIME mark, the next page loads underneath, then the wave leaves upward and the new
 * page rises in. It runs for internal link clicks; the back and forward buttons, new tabs and
 * reduced motion change pages directly.
 */
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, type ReactNode } from "react";
import { gsap } from "@/components/motion/gsap";
import { useSmoothScroll } from "@/components/motion/smooth-scroll";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** The wave edges' height in px (the board's 120px edges). */
const EDGE = 120;

/** The internal page a click leads to, or null when the click should be left to the browser. */
function internalTarget(e: MouseEvent, current: string): string | null {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return null;
  const a = (e.target as Element | null)?.closest("a");
  if (!a || a.target === "_blank" || a.hasAttribute("download")) return null;
  const url = new URL(a.href, location.href);
  if (url.origin !== location.origin) return null;
  // Same page (a #section link or the page you are on): no cover.
  if (url.pathname === current) return null;
  return url.pathname + url.search + url.hash;
}

/** Where the page's #section starts (less its scroll margin), or null without one. */
function hashTargetTop(): number | null {
  const target = location.hash ? document.getElementById(decodeURIComponent(location.hash.slice(1))) : null;
  if (!target) return null;
  return target.getBoundingClientRect().top + window.scrollY - (parseFloat(getComputedStyle(target).scrollMarginTop) || 0);
}

export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const cover = useRef<HTMLDivElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const mark = useRef<HTMLSpanElement>(null);
  const covering = useRef(false);
  const scroll = useSmoothScroll();

  /** Lets the wave leave upward and the page rise in, at the top or at the link's #section. */
  const reveal = useCallback(() => {
    if (!covering.current || !cover.current) return;
    covering.current = false;
    scroll.scrollTo(hashTargetTop() ?? 0, { immediate: true });
    gsap
      .timeline({ delay: 0.15 })
      .to(mark.current, { opacity: 0, duration: 0.25 })
      .to(cover.current, { y: -(cover.current.offsetHeight + EDGE), duration: 0.8, ease: "power3.inOut" }, "<")
      .set(cover.current, { visibility: "hidden" })
      .fromTo(content.current, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: "expo.out", clearProps: "transform,opacity" }, 0.35);
  }, [scroll]);

  // The new page is in.
  useEffect(() => {
    reveal();
  }, [pathname, reveal]);

  // Catch internal link clicks before Next's Link handles them, and play the wave in first.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (covering.current || prefersReducedMotion() || !cover.current) return;
      const href = internalTarget(e, location.pathname);
      if (!href) return;
      e.preventDefault();
      covering.current = true;
      gsap
        .timeline({
          onComplete: () => {
            router.push(href);
            // Never leave the wave up if the page does not change (an error, a redirect to the same path).
            setTimeout(reveal, 4000);
          },
        })
        .fromTo(cover.current, { y: window.innerHeight, visibility: "visible" }, { y: -EDGE, duration: 0.8, ease: "power3.inOut" })
        .to(mark.current, { opacity: 1, duration: 0.3 }, "-=0.25");
    };
    // Capture phase, so it runs before React's own click handling.
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [router, reveal]);

  return (
    <>
      <div ref={content}>{children}</div>
      <div ref={cover} aria-hidden="true" className="pointer-events-none invisible fixed inset-x-0 top-0 z-[90] h-[calc(100vh+240px)] text-champagne">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute top-0 block h-[120px] w-full fill-current">
          <path d="M0,120 L0,70 C240,10 480,100 760,56 C1040,12 1240,96 1440,40 L1440,120 Z" />
        </svg>
        <div className="absolute inset-x-0 top-[119px] bottom-[119px] flex items-center justify-center bg-champagne">
          <span ref={mark} className="lat text-[44px] font-bold tracking-[-0.02em] text-espresso opacity-0" dir="ltr">
            <span className="text-cocoa">NO</span>TIME
          </span>
        </div>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="absolute bottom-0 block h-[120px] w-full fill-current">
          <path d="M0,0 L0,60 C300,116 560,30 840,74 C1100,112 1280,40 1440,84 L1440,0 Z" />
        </svg>
      </div>
    </>
  );
}

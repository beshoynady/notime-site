"use client";

/**
 * Everything on Home that scroll drives, in one place (GSAP + ScrollTrigger; desktop only, and
 * nothing under reduced motion, which keeps the final state):
 * - sections marked `data-reveal` get `.is-in` once they are well in view (CSS plays the reveal);
 * - sections marked `data-loop` get `.is-off` while off screen, which pauses their CSS loops;
 * - the hero collage grows, blurs and fades as the hero scrolls away;
 * - the contour lines drift up behind the page;
 * - elements marked `data-rise="N"` rise in, scrubbed, from N% into their entry;
 * - the film's frame opens from a rounded window to the full screen.
 */
import { useRef, type ReactNode } from "react";
import { gsap, ScrollTrigger, useGSAP } from "@/components/motion/gsap";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el || prefersReducedMotion()) return;
      const mm = gsap.matchMedia();

      mm.add("(min-width: 1024px)", () => {
        el.dataset.motion = "";

        // A section also reveals when keyboard focus reaches it first, so focus never lands on hidden content.
        const reveal = (e: Event) => (e.currentTarget as HTMLElement).classList.add("is-in");
        const sections = gsap.utils.toArray<HTMLElement>("[data-reveal]");
        sections.forEach((section) => {
          ScrollTrigger.create({ trigger: section, start: "top 65%", once: true, onEnter: () => section.classList.add("is-in") });
          section.addEventListener("focusin", reveal);
        });

        // Sections with endless CSS loops run them only while on screen (see home.css).
        gsap.utils.toArray<HTMLElement>("[data-loop]").forEach((section) => {
          const pause = (st: ScrollTrigger) => section.classList.toggle("is-off", !st.isActive);
          ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onToggle: pause, onRefresh: pause });
        });

        gsap.to(".hm-collage", {
          scale: 1.45,
          y: 60,
          opacity: 0,
          filter: "blur(6px)",
          ease: "none",
          scrollTrigger: { trigger: ".hm-hero", start: "top top", end: "bottom top", scrub: true },
        });

        gsap.to(".hm-lines img", { y: -860, ease: "none", scrollTrigger: { trigger: el, start: "top top", end: "bottom bottom", scrub: true } });

        gsap.utils.toArray<HTMLElement>("[data-rise]").forEach((item) => {
          const from = Number(item.dataset.rise) / 100;
          gsap.fromTo(
            item,
            { y: 90, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: () => `top+=${item.offsetHeight * from} bottom`,
                end: () => `top+=${item.offsetHeight * (from + 0.6)} bottom`,
                scrub: true,
                invalidateOnRefresh: true,
              },
            },
          );
        });

        gsap.fromTo(
          ".hm-film-frame",
          { clipPath: "inset(30% 30% 30% 30% round 28px)" },
          { clipPath: "inset(0% 0% 0% 0% round 0px)", ease: "none", scrollTrigger: { trigger: ".hm-film", start: "top bottom", end: "top top", scrub: true } },
        );

        return () => {
          delete el.dataset.motion;
          sections.forEach((section) => section.removeEventListener("focusin", reveal));
          el.querySelectorAll(".is-in").forEach((section) => section.classList.remove("is-in"));
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="home">
      {children}
    </div>
  );
}

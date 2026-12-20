/**
 * Scroll helpers shared by the page motion wrappers (HomeMotion, AboutMotion). Call them inside a
 * GSAP matchMedia or context, so their ScrollTriggers are reverted with it.
 */
import { ScrollTrigger } from "@/components/motion/gsap";

/**
 * Sections marked `data-reveal` get `.is-in` once they are well in view, and the page CSS plays
 * the reveal. A section also reveals when keyboard focus reaches it first, so focus never lands on
 * hidden content. Returns a cleanup that removes the listeners and the classes.
 */
export function revealSections(root: HTMLElement): () => void {
  const reveal = (e: Event) => (e.currentTarget as HTMLElement).classList.add("is-in");
  const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  sections.forEach((section) => {
    ScrollTrigger.create({ trigger: section, start: "top 65%", once: true, onEnter: () => section.classList.add("is-in") });
    section.addEventListener("focusin", reveal);
  });
  return () => {
    sections.forEach((section) => {
      section.removeEventListener("focusin", reveal);
      section.classList.remove("is-in");
    });
  };
}

/**
 * Sections marked `data-loop` get `.is-off` while off screen, which the page CSS uses to pause their
 * endless CSS loops. SVG (SMIL) animations inside them pause too.
 */
export function pauseLoopsOffscreen(root: HTMLElement) {
  root.querySelectorAll<HTMLElement>("[data-loop]").forEach((section) => {
    const pause = (st: ScrollTrigger) => {
      section.classList.toggle("is-off", !st.isActive);
      section.querySelectorAll<SVGSVGElement>("svg:has(animate, animateTransform)").forEach((svg) => (st.isActive ? svg.unpauseAnimations() : svg.pauseAnimations()));
    };
    ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onToggle: pause, onRefresh: pause });
  });
}

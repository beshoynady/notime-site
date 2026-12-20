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
    section.addEventListener("focusin", reveal, { once: true });
  });
  return () => {
    sections.forEach((section) => {
      section.removeEventListener("focusin", reveal);
      section.classList.remove("is-in");
    });
  };
}

/**
 * Sections marked `data-loop` get `.is-off` while off screen, which pauses their endless CSS loops
 * (globals.css), and their SVG (SMIL) animations pause too. Runs at every width: phones save the
 * most. Returns a cleanup that restarts everything.
 */
export function pauseLoopsOffscreen(root: HTMLElement): () => void {
  const loops = Array.from(root.querySelectorAll<HTMLElement>("[data-loop]")).map((section) => ({
    section,
    svgs: Array.from(section.querySelectorAll<SVGSVGElement>("svg:has(animate, animateTransform)")),
  }));
  const setRunning = ({ section, svgs }: (typeof loops)[number], running: boolean) => {
    section.classList.toggle("is-off", !running);
    svgs.forEach((svg) => (running ? svg.unpauseAnimations() : svg.pauseAnimations()));
  };
  loops.forEach((loop) => {
    const pause = (st: ScrollTrigger) => setRunning(loop, st.isActive);
    ScrollTrigger.create({ trigger: loop.section, start: "top bottom", end: "bottom top", onToggle: pause, onRefresh: pause });
  });
  return () => loops.forEach((loop) => setRunning(loop, true));
}

/**
 * The desktop scroll setup both page wrappers share: marks the page as animated (`data-motion`,
 * which the page CSS uses to hide what will reveal) and reveals its sections. Returns one cleanup.
 */
export function startBoardMotion(root: HTMLElement): () => void {
  root.dataset.motion = "";
  const unreveal = revealSections(root);
  return () => {
    delete root.dataset.motion;
    unreveal();
  };
}

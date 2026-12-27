/**
 * Scroll helpers shared by the page motion wrappers (HomeMotion, AboutMotion). Call them inside a
 * GSAP matchMedia or context, so their ScrollTriggers are reverted with it.
 */
import { ScrollTrigger } from "@/components/motion/gsap";
import { syncSvgLoops } from "@/components/motion/loops";

/**
 * Sections marked `data-reveal` get `.is-in` once they are well in view, and the page CSS plays
 * the reveal. A section also reveals when keyboard focus reaches it first, so focus never lands on
 * hidden content. `start` is the ScrollTrigger position that counts as in view. Returns a cleanup that
 * removes the listeners and the classes.
 */
export function revealSections(root: HTMLElement, start = "top 65%"): () => void {
  const reveal = (e: Event) => (e.currentTarget as HTMLElement).classList.add("is-in");
  const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
  sections.forEach((section) => {
    ScrollTrigger.create({ trigger: section, start, once: true, onEnter: () => section.classList.add("is-in") });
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
 * (globals.css), and their SVG (SMIL) animations pause too. A section the visitor paused stays
 * paused when it comes back (syncSvgLoops). Runs at every width: phones save the most. Returns a
 * cleanup that restarts everything.
 */
export function pauseLoopsOffscreen(root: HTMLElement): () => void {
  const sections = Array.from(root.querySelectorAll<HTMLElement>("[data-loop]"));
  const setOnScreen = (section: HTMLElement, onScreen: boolean) => {
    section.classList.toggle("is-off", !onScreen);
    syncSvgLoops(section);
  };
  sections.forEach((section) => {
    const pause = (st: ScrollTrigger) => setOnScreen(section, st.isActive);
    ScrollTrigger.create({ trigger: section, start: "top bottom", end: "bottom top", onToggle: pause, onRefresh: pause });
  });
  return () => sections.forEach((section) => setOnScreen(section, true));
}

/**
 * The desktop scroll setup both page wrappers share: marks the page as animated (`data-motion`,
 * which the page CSS uses to hide what will reveal) and reveals its sections, at `start` if given.
 * Returns one cleanup.
 */
export function startBoardMotion(root: HTMLElement, start?: string): () => void {
  root.dataset.motion = "";
  const unreveal = revealSections(root, start);
  return () => {
    delete root.dataset.motion;
    unreveal();
  };
}

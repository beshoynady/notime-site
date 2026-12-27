/**
 * Brings the Work headline in once: each line's words rise from behind a hidden edge one after the
 * other, then warm light crosses the letters a single time. The words are split into lines and
 * words only, never letters, because Arabic letters must stay joined. The headline ends as the
 * plain text it began as. SplitText is registered here, not in motion/gsap.ts, so only this page
 * carries it.
 */
import { SplitText } from "gsap/SplitText";
import { gsap } from "@/components/motion/gsap";

gsap.registerPlugin(SplitText);

/** Starts the entrance and returns its clean-up. */
export function raiseHeadline(title: HTMLElement): () => void {
  const rtl = getComputedStyle(title).direction === "rtl";
  let split: SplitText | undefined;
  let rise: gsap.core.Timeline | undefined;
  let gone = false;

  const finish = () => {
    rise?.kill();
    split?.revert();
  };

  // The lines are measured in the page's own font.
  document.fonts.ready.then(() => {
    // work.css hides the headline until now, for 3 seconds at most. One already shown stays as it is.
    if (gone || getComputedStyle(title).opacity === "1") return;
    split = SplitText.create(title.children, { type: "lines,words", mask: "lines", linesClass: "wk-line", aria: "none" });
    title.dataset.ready = "";
    rise = gsap
      .timeline({ delay: 0.3, onComplete: finish })
      .from(split.words, {
        yPercent: 160,
        rotation: rtl ? -9 : 9,
        scale: 1.08,
        transformOrigin: rtl ? "100% 100%" : "0% 100%",
        duration: 1.5,
        ease: "expo.out",
        stagger: 0.17,
        clearProps: "transform",
      })
      .set(split.masks, { className: "wk-line-mask wk-lit" })
      .fromTo(split.masks, { backgroundPosition: rtl ? "0% 0" : "100% 0" }, { backgroundPosition: rtl ? "100% 0" : "0% 0", duration: 2.1, ease: "power2.inOut" });
  });

  return () => {
    gone = true;
    finish();
  };
}

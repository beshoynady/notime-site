/** Each section's SVGs with SMIL animations, found once. */
const svgLoops = new WeakMap<HTMLElement, SVGSVGElement[]>();

/**
 * The run state of a `data-loop` section's endless loops. Two things can stop them: the section
 * being off screen (`.is-off`, from pauseLoopsOffscreen) and the visitor's pause button
 * (`data-paused`, from LoopToggle, D244). CSS loops read both from globals.css; SVG (SMIL)
 * animations have no CSS switch, so this sets them to match. Either caller runs it after a change,
 * so neither undoes the other.
 */
/** True while a `data-loop` section's loops run: on screen, and not paused by the visitor. */
export const loopsRunning = (section: HTMLElement) => !section.classList.contains("is-off") && !section.hasAttribute("data-paused");

export function syncSvgLoops(section: HTMLElement) {
  let svgs = svgLoops.get(section);
  if (!svgs) {
    svgs = Array.from(section.querySelectorAll<SVGSVGElement>("svg:has(animate, animateTransform)"));
    svgLoops.set(section, svgs);
  }
  const running = loopsRunning(section);
  svgs.forEach((svg) => (running ? svg.unpauseAnimations() : svg.pauseAnimations()));
}

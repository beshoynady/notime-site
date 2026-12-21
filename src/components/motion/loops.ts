/**
 * The run state of a `data-loop` section's endless loops. Two things can stop them: the section
 * being off screen (`.is-off`, from pauseLoopsOffscreen) and the visitor's pause button
 * (`data-paused`, from LoopToggle, D244). CSS loops read both from globals.css; SVG (SMIL)
 * animations have no CSS switch, so this sets them to match. Either caller runs it after a change,
 * so neither undoes the other.
 */
export function syncSvgLoops(section: HTMLElement) {
  const running = !section.classList.contains("is-off") && !section.hasAttribute("data-paused");
  section.querySelectorAll<SVGSVGElement>("svg:has(animate, animateTransform)").forEach((svg) => (running ? svg.unpauseAnimations() : svg.pauseAnimations()));
}

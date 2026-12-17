const query = "(prefers-reduced-motion: reduce)";

/** True when the visitor asked for less motion. For event handlers and timelines; false on the server. */
export function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia(query).matches;
}

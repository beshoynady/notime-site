import type { CSSProperties } from "react";

/** Style for a revealed element: sets `--d`, the delay the reveal CSS waits before it plays. */
export function revealDelay(seconds: number): CSSProperties {
  return { "--d": `${Number(seconds.toFixed(2))}s` } as CSSProperties;
}

/** The prototype's About reveal rhythm: item `n` of a section waits 90ms more than the one before. */
export function revealStep(n: number): CSSProperties {
  return revealDelay(0.09 * n);
}

import type { CSSProperties } from "react";

/** Style for a revealed element: sets `--d`, the delay the reveal CSS waits before it plays. */
export function revealDelay(seconds: number): CSSProperties {
  return { "--d": `${Number(seconds.toFixed(2))}s` } as CSSProperties;
}

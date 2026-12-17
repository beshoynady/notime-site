/**
 * Decides whether the header should hide at scroll position `y`, given its last settled state.
 * It always shows near the top; further down it hides on a move down bigger than `delta`, shows
 * on a move up bigger than `delta`, and ignores smaller moves (finger jitter, Lenis's easing tail).
 */
export function nextHeaderHidden(prev: { y: number; hidden: boolean }, y: number, opts: { headerH: number; delta: number }): boolean {
  if (y < opts.headerH) return false;
  if (y - prev.y > opts.delta) return true;
  if (prev.y - y > opts.delta) return false;
  return prev.hidden;
}

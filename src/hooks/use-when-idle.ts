"use client";

import { startTransition, useEffect, useState } from "react";

/** How long to wait after the page has loaded, in a browser without `requestIdleCallback` (Safari). */
const SAFARI_WAIT = 1000;

/** Calls `run` once the page has loaded and the browser has nothing else to do. Returns the clean-up. */
export function whenIdle(run: () => void): () => void {
  let cancel = () => {};
  const wait = () => {
    if ("requestIdleCallback" in window) {
      const id = requestIdleCallback(run);
      cancel = () => cancelIdleCallback(id);
    } else {
      const id = setTimeout(run, SAFARI_WAIT);
      cancel = () => clearTimeout(id);
    }
  };
  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });
  return () => {
    window.removeEventListener("load", wait);
    cancel();
  };
}

/**
 * True once the page has loaded, the browser is idle and the screen matches `media`, and from then
 * on: the moment to prepare something the visitor can't see yet, such as a closed menu. React
 * prepares it in small pieces, so the page keeps answering.
 */
export function useWhenIdle(media: string): boolean {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const screen = window.matchMedia(media);
    const prepare = () => screen.matches && startTransition(() => setReady(true));
    screen.addEventListener("change", prepare);
    const cancel = whenIdle(prepare);
    return () => {
      screen.removeEventListener("change", prepare);
      cancel();
    };
  }, [media, ready]);

  return ready;
}

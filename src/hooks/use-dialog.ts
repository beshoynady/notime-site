"use client";

/**
 * The behaviour every modal panel shares (WhatsApp sheet, mobile menu): while `open`, focus moves
 * inside the panel and Tab stays there, Esc closes it, and the page behind stops scrolling. On
 * close, focus goes back to the element that opened it.
 */
import { useEffect, useRef, type RefObject } from "react";
import { useSmoothScroll } from "@/components/motion/smooth-scroll";

const focusable = 'a[href], button:not([disabled]), input:not([disabled]), textarea, select, [tabindex]:not([tabindex="-1"])';

/** The focusable elements inside `root` that are visible right now. */
function focusablesIn(root: HTMLElement): HTMLElement[] {
  return [...root.querySelectorAll<HTMLElement>(focusable)].filter((el) => el.offsetParent !== null || el === document.activeElement);
}

export function useDialog(
  panel: RefObject<HTMLElement | null>,
  open: boolean,
  onClose: () => void,
  opts: { initialFocus?: () => HTMLElement | null | undefined } = {},
) {
  const scroll = useSmoothScroll();
  // Latest callbacks, so a parent re-render never re-runs the open/close effect.
  const latest = useRef({ onClose, initialFocus: opts.initialFocus });
  useEffect(() => {
    latest.current = { onClose, initialFocus: opts.initialFocus };
  });

  useEffect(() => {
    const root = panel.current;
    if (!open || !root) return;
    const opener = document.activeElement as HTMLElement | null;
    scroll.stop();
    // Wait a frame so the panel is visible before focusing inside it.
    const raf = requestAnimationFrame(() => (latest.current.initialFocus?.() ?? focusablesIn(root)[0])?.focus());

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        latest.current.onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const items = focusablesIn(root);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);

    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      scroll.start();
      opener?.focus?.({ preventScroll: true });
    };
  }, [open, panel, scroll]);
}

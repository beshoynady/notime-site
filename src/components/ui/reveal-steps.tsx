"use client";

/**
 * A list whose items come in as they reach the screen, a quarter of a second apart when several
 * arrive together (Websites & Apps' AI section, D325, D328), so it is never an empty box. The items
 * are real text, there from the start without script and under reduced motion.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";

/** The time between one item and the next, when they arrive together. */
const ITEM_MS = 250;

export function RevealSteps({ items, label, className }: { items: ReactNode[]; label: string; className?: string }) {
  const list = useRef<HTMLUListElement>(null);

  useEffect(() => {
    if (!list.current || prefersReducedMotion()) return;
    const watch = new IntersectionObserver((entries) => {
      const arrived = entries.filter((entry) => entry.isIntersecting);
      for (const { target, isIntersecting } of entries) if (!isIntersecting) target.setAttribute("data-wait", "");
      arrived.forEach(({ target }, i) => {
        (target as HTMLElement).style.transitionDelay = `${i * ITEM_MS}ms`;
        target.removeAttribute("data-wait");
        watch.unobserve(target);
      });
    });
    for (const item of list.current.children) watch.observe(item);
    return () => watch.disconnect();
  }, []);

  return (
    <ul ref={list} aria-label={label} className={className}>
      {items.map((item, i) => (
        <li key={i}>{item}</li>
      ))}
    </ul>
  );
}

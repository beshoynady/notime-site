"use client";

/**
 * A list whose items come in one after another, once most of it is on screen (Websites & Apps' AI
 * section, D325). The items are real text, read by everyone from the start; only their entrance is
 * timed. Under reduced motion they all show at once.
 */
import type { ReactNode } from "react";
import { useSceneSteps } from "./scene-steps";

/** The time between one item and the next. */
const ITEM_MS = 2500;

export function RevealSteps({ items, label, className }: { items: ReactNode[]; label: string; className?: string }) {
  const { scene, step } = useSceneSteps<HTMLUListElement>(items.length, ITEM_MS);
  return (
    <ul ref={scene} aria-label={label} className={className}>
      {items.map((item, i) => (
        <li key={i} data-shown={i <= step || undefined}>
          {item}
        </li>
      ))}
    </ul>
  );
}

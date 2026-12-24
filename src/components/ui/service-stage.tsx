"use client";

/**
 * The shared parts of a specialty page's services stage (`specialty-layouts.md`): which service
 * is on the stage, the thumbnails that choose it, and a swipe on touch screens. Each page lays
 * out its own stage with them (in its `pages/<slug>` module).
 */
import "./service-stage.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import type { StageItem } from "@/content/specialty-pages";
import { cn } from "@/lib/cn";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { hashTarget } from "@/lib/hash-target";
import { localeDir, type Locale } from "@/lib/locale";

/** How long the previous scene stays under the new one while it opens (its CSS animation). */
const CHANGE_MS = 1000;

/** The least sideways travel, in pixels, that counts as a swipe. */
const SWIPE_PX = 40;

/** The service `step` places on from `index`, going round the ends. */
const wrap = (index: number, step: number, count: number) => (index + step + count) % count;

/** Whether the page reads right to left, so "next" is to the left. */
const useRtl = () => localeDir(useLocale() as Locale) === "rtl";

/**
 * The stage's state: the current service, the one it is leaving (for the change animation), and
 * the services whose pictures may load (those chosen so far and the one after the current one). A
 * menu link to a service's #anchor puts that service on the stage, on arrival (at once, with no
 * change animation) and on a later hash change; the anchors are the ids of the page's scenes.
 */
export function useServiceStage(items: readonly StageItem[]) {
  const count = items.length;
  // As text: a refresh of the page's data brings a new `items` list, which must not count as an arrival.
  const anchors = items.map((item) => item.anchor).join(" ");
  const [stage, setStage] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });
  // None before the page runs, so a menu link's own service loads first (each scene shows its blur).
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set());

  const select = useCallback(
    (index: number, animate = true) => {
      setStage((was) => (was.current === index ? was : { current: index, previous: animate ? was.current : null }));
      setSeen((was) => new Set([...was, index, wrap(index, 1, count)]));
    },
    [count],
  );

  // The previous scene leaves once the new one has opened over it.
  useEffect(() => {
    if (stage.previous === null) return;
    const timer = setTimeout(() => setStage((was) => ({ ...was, previous: null })), CHANGE_MS);
    return () => clearTimeout(timer);
  }, [stage]);

  // On arrival (the next frame), the service the URL's #anchor names, or the first, whose next
  // picture may then load; later, any service a link names.
  useEffect(() => {
    const named = () => anchors.split(" ").indexOf(hashTarget()?.id ?? "");
    const arrival = requestAnimationFrame(() => select(Math.max(named(), 0), false));
    const onHash = () => {
      const index = named();
      if (index >= 0) select(index);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(arrival);
      window.removeEventListener("hashchange", onHash);
    };
  }, [anchors, select]);

  return { ...stage, seen, select };
}

/**
 * Pointer handlers that turn a sideways swipe on a touch screen into the next or the previous
 * service, the reading way (in Arabic a swipe to the right goes on).
 */
export function useSwipe(count: number, current: number, select: (index: number) => void) {
  const rtl = useRtl();
  const start = useRef<number | null>(null);
  return {
    onPointerDown: (event: PointerEvent<HTMLElement>) => {
      start.current = event.pointerType === "mouse" ? null : event.clientX;
    },
    onPointerUp: (event: PointerEvent<HTMLElement>) => {
      if (start.current === null) return;
      const travel = event.clientX - start.current;
      start.current = null;
      if (Math.abs(travel) < SWIPE_PX) return;
      select(wrap(current, rtl === travel > 0 ? 1 : -1, count));
    },
  };
}

/** The thumbnail a key moves to from `current` (arrows in the reading direction, Home, End), or null. */
function keyTarget(key: string, current: number, count: number, rtl: boolean): number | null {
  if (key === "ArrowRight") return wrap(current, rtl ? -1 : 1, count);
  if (key === "ArrowLeft") return wrap(current, rtl ? 1 : -1, count);
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
}

/**
 * The services as thumbnails: the tabs pattern, one real button per service with its picture (if
 * it has one) and short name (the button reads the full one, which contains it). The arrow keys, Home and End move
 * between them and choose as they go; each controls the service's card (`<anchor>-panel`). Where
 * the row scrolls sideways (phones), it brings the current one into view after every change,
 * scrolling only the row.
 */
export function StageThumbs({
  items,
  current,
  onSelect,
  label,
  className,
}: {
  items: readonly StageItem[];
  current: number;
  onSelect: (index: number) => void;
  label: string;
  className?: string;
}) {
  const rtl = useRtl();
  const row = useRef<HTMLDivElement>(null);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  // Centre the current thumbnail in the row when the row scrolls (never the page).
  useEffect(() => {
    const strip = row.current;
    const button = buttons.current[current];
    if (!strip || !button || strip.scrollWidth <= strip.clientWidth) return;
    const box = strip.getBoundingClientRect();
    const at = button.getBoundingClientRect();
    strip.scrollBy({ left: at.left + at.width / 2 - (box.left + box.width / 2), behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }, [current]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = keyTarget(event.key, current, items.length, rtl);
    if (next === null) return;
    event.preventDefault();
    onSelect(next);
    buttons.current[next]?.focus();
  };

  return (
    <div ref={row} role="tablist" aria-label={label} className={cn("stg-thumbs", className)} onKeyDown={onKeyDown}>
      {items.map((item, i) => (
        <button
          key={item.anchor}
          ref={(button) => {
            buttons.current[i] = button;
          }}
          type="button"
          role="tab"
          id={`${item.anchor}-tab`}
          aria-label={item.title}
          aria-selected={i === current}
          aria-controls={`${item.anchor}-panel`}
          tabIndex={i === current ? 0 : -1}
          className="stg-thumb"
          onClick={() => onSelect(i)}
        >
          {item.scene && <Image src={item.scene.src} alt="" width={160} height={90} sizes="(min-width: 1024px) 160px, 120px" className="stg-thumb-pic" />}
          <span className="stg-thumb-name" aria-hidden="true">
            {item.short}
          </span>
        </button>
      ))}
    </div>
  );
}

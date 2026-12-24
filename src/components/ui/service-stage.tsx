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
 * menu link to a service's #anchor puts that service on the stage, on arrival and on a later hash
 * change; the anchors are the ids of the page's scenes.
 */
export function useServiceStage(items: readonly StageItem[]) {
  const count = items.length;
  const [stage, setStage] = useState<{ current: number; previous: number | null }>({ current: 0, previous: null });
  const [seen, setSeen] = useState<ReadonlySet<number>>(() => new Set([0]));

  const select = useCallback(
    (index: number) => {
      setStage((was) => (was.current === index ? was : { current: index, previous: was.current }));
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
    const named = () => items.findIndex((item) => item.anchor === hashTarget()?.id);
    const arrival = requestAnimationFrame(() => select(Math.max(named(), 0)));
    const onHash = () => {
      const index = named();
      if (index >= 0) select(index);
    };
    window.addEventListener("hashchange", onHash);
    return () => {
      cancelAnimationFrame(arrival);
      window.removeEventListener("hashchange", onHash);
    };
  }, [items, select]);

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
 * The services as thumbnails: the tabs pattern, one real button per service with its picture and
 * name. The arrow keys, Home and End move between them and choose as they go; each controls the
 * service's card (`<anchor>-panel`). The button carries the service's name, so a page's CSS may
 * hide the visible one (`.stg-thumb-name`) on a small stage.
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
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const next = keyTarget(event.key, current, items.length, rtl);
    if (next === null) return;
    event.preventDefault();
    onSelect(next);
    buttons.current[next]?.focus();
  };

  return (
    <div role="tablist" aria-label={label} className={cn("stg-thumbs", className)} onKeyDown={onKeyDown}>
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
          <Image src={item.scene.src} alt="" width={160} height={90} sizes="(min-width: 1024px) 128px, 64px" className="stg-thumb-pic" />
          <span className="stg-thumb-name" aria-hidden="true">
            {item.title}
          </span>
        </button>
      ))}
    </div>
  );
}

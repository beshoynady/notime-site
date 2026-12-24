"use client";

/**
 * How Marketing's wall moves: which service is open, and the measures that let a tile's picture
 * grow into a large one (and back) as the same picture, with only a transform and a clip.
 */
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefObject } from "react";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import type { StageItem } from "@/content/specialty-pages";
import { hashTarget } from "@/lib/hash-target";
import { PHOTO, shoeIn } from "./marketing-brand-pictures";

/** How long a tile takes to grow or to go back. */
const GROW_MS = 620;
const EASE = "cubic-bezier(0.65, 0, 0.2, 1)";

/** The width the scene's travelling shoe is laid out at (`.mw-shoe`). */
const SHOE_W = 300;

/** An element's place in the wall as laid out, whatever is moving. */
function placeIn(wall: HTMLElement, el: HTMLElement) {
  let x = 0;
  let y = 0;
  for (let at: HTMLElement | null = el; at && at !== wall; at = at.offsetParent as HTMLElement | null) {
    x += at.offsetLeft;
    y += at.offsetTop;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
}

/**
 * What makes a large picture look exactly like its tile: the clip on the wall-sized layer around it
 * (top, right, bottom, left) and the photo's transform.
 */
function asTile(wall: HTMLElement, anchor: string, photo: HTMLElement) {
  const tile = wall.querySelector<HTMLElement>(`[data-tile="${anchor}"]`);
  const small = tile?.querySelector<HTMLElement>("[data-photo]");
  if (!tile || !small) return null;
  const box = placeIn(wall, tile);
  const from = placeIn(wall, small);
  const to = placeIn(wall, photo);
  const clip = [box.y, wall.offsetWidth - box.x - box.w, wall.offsetHeight - box.y - box.h, box.x].map((side) => `${side}px`).join(" ");
  return { clip, transform: `translate(${from.x - to.x}px, ${from.y - to.y}px) scale(${from.w / to.w})`, at: to, from };
}

/**
 * Writes the scene's measures as CSS variables while it is on (`on`), and again when the wall changes
 * size: each large picture's tile (`--clip`, `--as-tile`) and the shoe's place in it (`--x`, `--y`,
 * `--s` with the picture's number in the scene, and the same with `-tile` for the small one), which
 * the scene's keyframes read.
 */
export function useSceneMeasures(wall: RefObject<HTMLElement | null>, on: boolean) {
  useLayoutEffect(() => {
    const el = wall.current;
    if (!el || !on) return;
    const measure = () => {
      el.querySelectorAll<HTMLElement>("[data-big]").forEach((big, n) => {
        const anchor = big.dataset.big ?? "";
        const photo = big.querySelector<HTMLElement>("[data-photo]");
        const tile = photo && asTile(el, anchor, photo);
        if (!tile) return;
        big.style.setProperty("--clip", tile.clip);
        big.style.setProperty("--as-tile", tile.transform);
        const shoe = shoeIn(anchor);
        for (const [name, photoAt] of [
          ["", tile.at],
          ["-tile", tile.from],
        ] as const) {
          const scale = photoAt.w / PHOTO.w;
          el.style.setProperty(`--x${n}${name}`, `${photoAt.x + shoe.x * scale}px`);
          el.style.setProperty(`--y${n}${name}`, `${photoAt.y + shoe.y * scale}px`);
          el.style.setProperty(`--s${n}${name}`, `${(shoe.w * scale) / SHOE_W}`);
        }
      });
    };
    measure();
    const resized = new ResizeObserver(measure);
    resized.observe(el);
    return () => resized.disconnect();
  }, [wall, on]);
}

/**
 * A service's panel growing from its tile to its full size (or the other way with `reverse`); null
 * when there is nothing to move, or under reduced motion.
 */
function movePanel(wall: HTMLElement | null, anchor: string, direction: "normal" | "reverse") {
  const panel = document.getElementById(anchor);
  const photo = panel?.querySelector<HTMLElement>("[data-photo]");
  const tile = wall && photo && asTile(wall, anchor, photo);
  if (!panel || !tile || prefersReducedMotion()) return null;
  const timing: KeyframeAnimationOptions = { duration: GROW_MS, easing: EASE, direction, fill: "both" };
  photo.animate([{ transform: tile.transform }, { transform: "none" }], timing);
  panel.querySelector(".mw-card")?.animate([{ opacity: 0 }, { opacity: 0, offset: 0.5 }, { opacity: 1 }], timing);
  return panel.animate([{ clipPath: `inset(${tile.clip} round 16px)` }, { clipPath: "inset(0px round 16px)" }], timing);
}

/** Lets go of the animations `movePanel` put on a panel. */
function release(anchor: string) {
  document
    .getElementById(anchor)
    ?.getAnimations({ subtree: true })
    .forEach((animation) => {
      if (!(animation instanceof CSSAnimation)) animation.cancel();
    });
}

/** How a service opens: whether its panel grows out of its tile, and whether the focus goes with it. */
interface HowToOpen {
  grow: boolean;
  focus: boolean;
}

/**
 * The open service (its index, or null for the wall), with the ways to change it. Opening grows the
 * service's panel out of its tile and moves the focus to its back button; closing returns both. A
 * menu link to a service's #anchor opens it, on arrival (at once) and later. `onOpen` runs first.
 */
export function useOpenService(wall: RefObject<HTMLElement | null>, items: readonly StageItem[], onOpen: () => void) {
  const [open, setOpen] = useState<number | null>(null);
  // How the service about to open does so, for the effect after the next render.
  const next = useRef<HowToOpen | null>(null);
  const closing = useRef(false);
  // The service just closed: the focus goes back to its tile.
  const closed = useRef<string | null>(null);

  const show = useCallback(
    (index: number, how: HowToOpen) => {
      if (closing.current) return;
      onOpen();
      next.current = how;
      setOpen(index);
    },
    [onOpen],
  );

  useLayoutEffect(() => {
    if (open === null && closed.current) {
      release(closed.current);
      wall.current?.querySelector<HTMLElement>(`[data-tile="${closed.current}"] button`)?.focus({ preventScroll: true });
      closed.current = null;
    }
    if (open === null || !next.current) return;
    const { grow, focus } = next.current;
    next.current = null;
    if (grow) {
      const { anchor } = items[open];
      // The tile's own sharp picture stands in until the large one loads.
      const small = wall.current?.querySelector<HTMLImageElement>(`[data-tile="${anchor}"] img`)?.currentSrc;
      const photo = document.getElementById(anchor)?.querySelector<HTMLElement>("[data-photo]");
      if (small && photo) photo.style.backgroundImage = `url("${small}")`;
      // Nothing stays on the panel once it is open, so a resize or the next visit starts clean.
      const growing = movePanel(wall.current, anchor, "normal");
      if (growing) growing.onfinish = () => release(anchor);
    }
    if (focus) document.getElementById(items[open].anchor)?.querySelector<HTMLElement>("[data-back]")?.focus({ preventScroll: true });
  }, [open, items, wall]);

  /** Shrinks the open service back into its tile, then the wall is what shows. */
  const close = () => {
    if (open === null || closing.current) return;
    const { anchor } = items[open];
    const done = () => {
      closing.current = false;
      closed.current = anchor;
      setOpen(null);
    };
    release(anchor);
    const shrinking = movePanel(wall.current, anchor, "reverse");
    if (!shrinking) return done();
    closing.current = true;
    shrinking.onfinish = done;
  };

  useEffect(() => {
    /** Opens the service the URL's #anchor names, if it is one of these. */
    const openNamed = () => {
      const index = items.findIndex((item) => item.anchor === hashTarget()?.id);
      if (index >= 0) show(index, { grow: false, focus: false });
    };
    const arrival = requestAnimationFrame(openNamed);
    window.addEventListener("hashchange", openNamed);
    return () => {
      cancelAnimationFrame(arrival);
      window.removeEventListener("hashchange", openNamed);
    };
  }, [items, show]);

  return { open, show, close };
}

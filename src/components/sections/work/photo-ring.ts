/**
 * Turns the Work hero's ring of photos (the maths is in lib/photo-ring.ts). The ring opens out from
 * the middle, then turns slowly until the visitor pauses it (LoopToggle) or it leaves the screen. A
 * project's name, pointed at or focused, brings that project's photo to the front; the mouse leans
 * the ring a little. With `still` (reduced motion) nothing moves by itself: the ring is open, and a
 * name's photo is simply at the front.
 */
import { gsap } from "@/components/motion/gsap";
import { loopsRunning } from "@/components/motion/loops";
import { ringPlace, ringSize, ringStep, shortestTurn, turnToFront } from "@/lib/photo-ring";

/** The ring's opening, in seconds. */
const OPENING = 1.1;
/** How far the mouse leans the ring from side to side, in px. */
const LEAN = 70;

/** Starts the ring in the hero and returns its clean-up. */
export function startPhotoRing(hero: HTMLElement, still: boolean): () => void {
  const space = hero.querySelector<HTMLElement>(".wk-space");
  if (!space) return () => {};
  const cards = Array.from(space.querySelectorAll<HTMLElement>(".wk-card"));
  const links = Array.from(hero.querySelectorAll<HTMLElement>("[data-show]"));

  let size = ringSize(space.clientWidth, space.clientHeight);
  let turn = 0;
  let open = still ? 1 : 0;
  let tilt = 0;
  let tiltTo = 0;
  /** The turn that puts the chosen project's photo at the front, while a name is pointed at. */
  let aim: number | null = null;

  const draw = () => {
    cards.forEach((card, i) => {
      const { x, y, flip, lean, scale, z } = ringPlace(i, cards.length, turn, size, open, tilt);
      card.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) perspective(1000px) rotateY(${flip.toFixed(4)}rad) rotateZ(${lean.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
      card.style.zIndex = String(z);
    });
  };

  const tick = (_time: number, deltaMs: number) => {
    if (hero.classList.contains("is-off")) return;
    const turning = loopsRunning(hero);
    if (!turning && aim === null && open === 1) return;
    const seconds = Math.min(deltaMs / 1000, 0.05);
    open = Math.min(1, open + seconds / OPENING);
    tilt += (tiltTo - tilt) * Math.min(1, seconds * 4);
    if (aim !== null) turn += shortestTurn(turn, aim) * Math.min(1, seconds * 5);
    else if (turning) turn += ringStep(seconds, open);
    draw();
  };

  /** Brings a project's photo to the front and marks its name; null lets the ring turn on. */
  const show = (project: string | null) => {
    links.forEach((link) => link.toggleAttribute("data-on", link.dataset.show === project));
    const index = cards.findIndex((card) => card.dataset.project === project);
    aim = index < 0 ? null : turnToFront(index, cards.length);
    if (still && aim !== null) {
      turn = aim;
      draw();
    }
  };
  const choose = (e: Event) => show((e.currentTarget as HTMLElement).dataset.show ?? null);
  const release = () => show(null);
  const lean = (e: PointerEvent) => {
    if (e.pointerType === "mouse") tiltTo = (e.clientX / space.clientWidth - 0.5) * LEAN;
  };

  const listeners = new AbortController();
  const { signal } = listeners;
  links.forEach((link) => {
    link.addEventListener("mouseenter", choose, { signal });
    link.addEventListener("mouseleave", release, { signal });
    link.addEventListener("focus", choose, { signal });
    link.addEventListener("blur", release, { signal });
  });
  const resized = new ResizeObserver(() => {
    size = ringSize(space.clientWidth, space.clientHeight);
    draw();
  });
  resized.observe(space);
  draw();
  space.dataset.ready = "";
  if (!still) {
    space.addEventListener("pointermove", lean, { signal });
    gsap.ticker.add(tick);
  }

  return () => {
    gsap.ticker.remove(tick);
    listeners.abort();
    resized.disconnect();
  };
}

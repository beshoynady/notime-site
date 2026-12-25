"use client";

/**
 * The living part of the Home hero (D299): the desert picture and its sand, the gallery, the bar of
 * the six specialties and the pause button, all driven by one shared state (`hero-clock`).
 *
 * - One loop (requestAnimationFrame) moves the clock; the bar's fill, the photos, the name and the
 *   sand all read it. It stops while the hero is out of sight, the tab is hidden, the visitor has
 *   paused it, or they prefer reduced motion; then the current drawing shows finished and still.
 *   Keyboard focus in the gallery or the bar holds it the same way, until focus leaves them.
 * - The picture is a normal image from the first paint. The WebGL scene (`hero-sand`) starts after
 *   the page has loaded, in a worker that draws on the two canvases handed to it, so it never holds
 *   up the page; it fades in over the same picture. Without a GPU, or OffscreenCanvas, the picture stays.
 * - Desktop: the bar's links choose a service on hover or focus after 120ms, so a passing mouse
 *   changes nothing, and a click opens the page. Phones: six buttons switch the photo of
 *   the small square, and the whole square is a real link to the specialty on show (D339).
 * - The title types itself once, uncovered letter by letter from the painted words.
 */
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { PauseButton } from "@/components/ui/pause-button";
import { revealDelay } from "@/lib/reveal";
import type { SpecialtySlug } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import { advanceClock, chooseService, HERO_MAX_STEP, HERO_TURN, sandStep, startClock, startSand, togglePause } from "@/lib/hero-clock";
import type { FromScene, SandScene, SceneSizes, ToScene } from "./hero-sand";

export interface HeroService {
  slug: SpecialtySlug;
  name: string;
  href: string;
  /** The big photo first, then the three small ones (desktop only). */
  frames: { src: string; caption: string }[];
}

const PHONE = "(max-width: 1023.98px)";
const REDUCE = "(prefers-reduced-motion: reduce)";
/** How long the pointer must rest on a service in the bar before it is chosen. */
const HOVER_DELAY = 120;
/** Where keyboard focus holds the turn: the gallery and the bar (not the pause button, which acts at once). */
const HOLD_ZONE = ".hm-stage, .hm-index, .hm-bars";

/**
 * Sets the bars from the clock: the current service's bars (the desktop link's and the phone
 * button's) at `fraction`, the others empty. While `running`, the current ones then fill to the end
 * of the turn as a compositor transition, so the page does no work per frame for them.
 */
function syncBars(hero: HTMLElement | null, fraction: number, running: boolean) {
  if (!hero) return;
  for (const bar of hero.querySelectorAll<HTMLElement>(".hm-bar i")) {
    bar.style.transition = "none";
    bar.style.scale = "";
  }
  const current = Array.from(hero.querySelectorAll<HTMLElement>("[data-on] > .hm-bar i"));
  for (const bar of current) bar.style.scale = `${fraction.toFixed(4)} 1`;
  if (!running || !current.length) return;
  current[0].getBoundingClientRect(); // commits the start before the transition
  for (const bar of current) {
    bar.style.transition = `scale ${Math.round((1 - fraction) * HERO_TURN)}ms linear`;
    bar.style.scale = "1 1";
  }
}

/** A media query's answer, false on the server. */
function useMedia(query: string) {
  return useSyncExternalStore(
    (onChange) => {
      const list = window.matchMedia(query);
      list.addEventListener("change", onChange);
      return () => list.removeEventListener("change", onChange);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/**
 * Types the title once: its words are laid out whole and only uncovered, from the start side, so
 * Arabic letters keep their joined shapes and nothing moves. It only starts while the page is fresh
 * (a slow phone that painted the title long ago keeps it as it is).
 */
function useTypedTitle(root: React.RefObject<HTMLElement | null>, reduce: boolean) {
  useEffect(() => {
    const title = root.current?.querySelector<HTMLElement>(".hm-title");
    if (!title || reduce || performance.now() > 4000) return;
    const lines = Array.from(title.querySelectorAll<HTMLElement>(".hm-ln > span"));
    const rtl = getComputedStyle(title).direction === "rtl";
    const clip = (line: HTMLElement, shown: number) => {
      const hide = `${Math.max(0, 100 - shown * 100)}%`;
      line.style.clipPath = rtl ? `inset(-20% -2% -20% ${hide})` : `inset(-20% ${hide} -20% -2%)`;
    };
    lines.forEach((line) => clip(line, 0));
    const caret = document.createElement("i");
    caret.className = "hm-caret";
    caret.ariaHidden = "true";
    let timer: ReturnType<typeof setTimeout>;
    let stopped = false;

    const run = () => {
      if (stopped) return;
      // Everything is measured once here, so the typing itself only writes (no layout per letter).
      // One step per letter: how much of its line is shown once that letter is, where the caret
      // stands then, and the pause after it.
      const steps: { line: HTMLElement; shown: number; caretAt: number; wait: number }[] = [];
      for (const line of lines) {
        const text = line.firstChild;
        if (!(text instanceof Text)) continue;
        const box = line.getBoundingClientRect();
        const host = line.parentElement!;
        // The line's own start inside its padded box.
        const start = rtl ? host.offsetWidth - (line.offsetLeft + line.offsetWidth) : line.offsetLeft;
        let far = 0;
        for (let i = 0; i < text.data.length; i++) {
          const range = document.createRange();
          range.setStart(text, i);
          range.setEnd(text, i + 1);
          const r = range.getBoundingClientRect();
          far = Math.max(far, rtl ? (box.right - r.left) / box.width : (r.right - box.left) / box.width);
          const letter = text.data[i];
          const shown = i === text.data.length - 1 ? 1.02 : far;
          steps.push({ line, shown, caretAt: start + box.width * Math.min(1, shown) + 3, wait: letter === " " ? 95 : /[،.]/.test(letter) ? 260 : 62 });
        }
      }
      let i = 0;
      const next = () => {
        const step = steps[i++];
        if (!step) {
          lines.forEach((line) => (line.style.clipPath = ""));
          timer = setTimeout(() => caret.classList.add("is-gone"), 1800);
          return;
        }
        clip(step.line, step.shown);
        if (caret.parentElement !== step.line.parentElement) step.line.parentElement!.append(caret);
        caret.style.insetInlineStart = `${step.caretAt}px`;
        timer = setTimeout(next, step.wait);
      };
      timer = setTimeout(next, 350);
    };
    document.fonts.ready.then(run);

    return () => {
      stopped = true;
      clearTimeout(timer);
      caret.remove();
      lines.forEach((line) => (line.style.clipPath = ""));
    };
  }, [root, reduce]);
}

/** The photo's and the drawing's boxes in hero pixels, and the hero's size, for the scene. */
function measure(hero: HTMLElement, photo: HTMLElement, drawing: HTMLElement): SceneSizes {
  const h = hero.getBoundingClientRect();
  const inHero = (r: DOMRect) => ({ left: r.left - h.left, top: r.top - h.top, width: r.width, height: r.height });
  return { hero: [h.width, h.height], photo: inHero(photo.getBoundingClientRect()), drawing: inHero(drawing.getBoundingClientRect()) };
}

/** Runs `fn` once the page has loaded and the browser is idle, so the scene never delays the page. */
function afterLoad(fn: () => void) {
  // Safari has no requestIdleCallback: a short timeout stands in.
  const idle = "requestIdleCallback" in window;
  let handle = 0;
  const go = () => (handle = idle ? requestIdleCallback(fn, { timeout: 2500 }) : window.setTimeout(fn, 200));
  if (document.readyState === "complete") go();
  else window.addEventListener("load", go, { once: true });
  return () => {
    window.removeEventListener("load", go);
    if (idle) cancelIdleCallback(handle);
    else clearTimeout(handle);
  };
}

export function HeroShow({
  services,
  explore,
  exploreOne,
  indexLabel,
  mirrored,
  children,
}: {
  services: HeroService[];
  /** The link on the photo: its words on desktop, and on the phones' small square. */
  explore: string;
  exploreOne: string;
  indexLabel: string;
  /** English: the layout, the picture and the gallery's tilt are the mirror of the Arabic board. */
  mirrored: boolean;
  children: ReactNode;
}) {
  const t = useTranslations("loops");
  const phone = useMedia(PHONE);
  const reduce = useMedia(REDUCE);
  const root = useRef<HTMLElement>(null);
  const photo = useRef<HTMLImageElement>(null);
  const pictureCanvas = useRef<HTMLCanvasElement>(null);
  const grainCanvas = useRef<HTMLCanvasElement>(null);
  const drawingBox = useRef<HTMLDivElement>(null);
  // The pointer's depth is written here, on the gallery only.
  const collage = useRef<HTMLDivElement>(null);

  // The shared state. React hears only of a new service (every 5.5s) and of pause; the time and the
  // sand move in refs, read by the loop.
  const clock = useRef(startClock());
  const sand = useRef(startSand());
  const scene = useRef<Pick<SandScene, "draw"> | null>(null);
  // The scene's clock in seconds; it starts a little in so the wind and glints are already moving.
  const time = useRef(14);
  const eye = useRef<[number, number]>([0, 0]);
  const aim = useRef<[number, number]>([0, 0]);
  const [shown, setShown] = useState(0);
  const [paused, setPaused] = useState(false);
  // Keyboard focus in the gallery or the bar holds the turn, as a pause does, so the focused link
  // never goes inert under the visitor and the service they reached stays on show (WCAG 2.2.2, 2.4.3).
  const [held, setHeld] = useState(false);
  // Nothing moves the show on its own now: it shows still, its drawing finished.
  const still = reduce || paused || held;
  const [webgl, setWebgl] = useState(false);
  // Each newly shown set is laid over the one before it, so the photos cross-fade new over old.
  const [layers, setLayers] = useState<number[]>(() => services.map((_, i) => (i === 0 ? 1 : 0)));
  // Sets whose photos have been needed, so the rest wait (the next one loads ahead of its turn).
  const [needed, setNeeded] = useState(() => new Set([0, 1]));
  const hoverTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // Whether the loop is running now (in sight, tab shown, not paused): the bars fill only then.
  const running = useRef(false);

  const show = useCallback(
    (k: number) => {
      setShown(k);
      setLayers((z) => z.map((v, i) => (i === k ? Math.max(...z) + 1 : v)));
      setNeeded((s) => (s.has(k) && s.has((k + 1) % services.length) ? s : new Set([...s, k, (k + 1) % services.length])));
    },
    [services.length],
  );

  /** Shows the current state still: the finished drawing, the bar full under reduced motion. */
  const drawStill = useCallback(() => {
    sand.current = sandStep(sand.current, clock.current, 0, true);
    syncBars(root.current, reduce ? 1 : clock.current.t / HERO_TURN, false);
    scene.current?.draw(time.current, sand.current, eye.current);
  }, [reduce]);

  /** Chooses service `k`: the bar, the photos and the sand change together. */
  const choose = useCallback(
    (k: number) => {
      if (k === clock.current.k) return;
      clock.current = chooseService(clock.current, k);
      show(k);
      // Nothing moves it on its own now (paused, held, reduced motion): show it finished.
      if (!running.current) drawStill();
    },
    [show, drawStill],
  );

  /** Bar hover or focus: chosen only if the pointer stays 120ms; the last one asked for wins. */
  const ask = (k: number) => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => choose(k), HOVER_DELAY);
  };
  const unask = () => clearTimeout(hoverTimer.current);
  useEffect(() => () => clearTimeout(hoverTimer.current), []);

  const togglePaused = () => {
    clock.current = togglePause(clock.current);
    setPaused(clock.current.paused);
  };

  useTypedTitle(root, reduce);

  // The loop: one clock for everything, at most 30 frames a second on phones.
  useEffect(() => {
    const hero = root.current;
    if (!hero) return;
    if (still) {
      drawStill();
      return;
    }
    let frame = 0;
    let last = 0;
    let prev = 0;
    let onScreen = true;

    const tick = (now: number) => {
      frame = requestAnimationFrame(tick);
      if (phone && now - prev < 32) return;
      prev = now;
      const dt = Math.min(last ? now - last : 0, HERO_MAX_STEP);
      last = now;
      const before = clock.current;
      clock.current = advanceClock(before, dt, services.length);
      if (clock.current.k !== before.k) show(clock.current.k);
      sand.current = sandStep(sand.current, clock.current, dt, false);
      // The pointer's depth, eased; written only while it is still settling.
      const [ex, ey] = eye.current;
      const [ax, ay] = aim.current;
      if (Math.abs(ax - ex) + Math.abs(ay - ey) > 0.002) {
        eye.current = [ex + (ax - ex) * 0.035, ey + (ay - ey) * 0.035];
        const [mx, my] = eye.current.map((v) => v.toFixed(3));
        const style = collage.current?.style;
        if (style && style.getPropertyValue("--mx") !== mx) style.setProperty("--mx", mx);
        if (style && style.getPropertyValue("--my") !== my) style.setProperty("--my", my);
      }
      time.current += dt / 1000;
      scene.current?.draw(time.current, sand.current, eye.current);
    };
    // Runs only while the hero is in sight and the tab is shown; a restart never jumps ahead.
    const run = () => {
      cancelAnimationFrame(frame);
      last = 0;
      running.current = onScreen && !document.hidden;
      if (running.current) frame = requestAnimationFrame(tick);
      syncBars(hero, clock.current.t / HERO_TURN, running.current);
    };
    const watch = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      run();
    });
    watch.observe(hero);
    document.addEventListener("visibilitychange", run);
    run();
    return () => {
      cancelAnimationFrame(frame);
      running.current = false;
      watch.disconnect();
      document.removeEventListener("visibilitychange", run);
    };
  }, [still, phone, services.length, show, drawStill]);

  // The WebGL scene, after the page has loaded; rebuilt when the layout switches at 1024px.
  useEffect(() => {
    const hero = root.current;
    const img = photo.current;
    const picture = pictureCanvas.current;
    const grains = grainCanvas.current;
    const drawing = drawingBox.current;
    if (!hero || !img || !picture || !grains || !drawing) return;
    let worker: Worker | undefined;
    let resize: ResizeObserver | undefined;
    // The scene draws in a worker, on the canvases handed over to it (OffscreenCanvas). Where that
    // is missing, the photo stays on its own.
    const cancel = afterLoad(() => {
      if (!("transferControlToOffscreen" in picture) || !img.currentSrc) return;
      const send = (message: ToScene, transfer: Transferable[] = []) => worker?.postMessage(message, transfer);
      worker = new Worker(new URL("./hero-sand.worker.ts", import.meta.url));
      worker.onmessage = ({ data }: MessageEvent<FromScene>) => {
        setWebgl(data.type === "ready");
        if (data.type !== "ready") {
          scene.current = null;
          worker?.terminate();
        }
      };
      const canvases = [picture.transferControlToOffscreen(), grains.transferControlToOffscreen()];
      const [pictureOff, grainsOff] = canvases;
      const sizes = measure(hero, img, drawing);
      send({ type: "start", picture: pictureOff, grains: grainsOff, src: img.currentSrc, dir: mirrored ? -1 : 1, phone, sizes }, canvases);
      scene.current = { draw: (time, sand, eye) => send({ type: "draw", time, sand, eye }) };
      scene.current.draw(time.current, sand.current, eye.current);
      resize = new ResizeObserver(() => send({ type: "resize", sizes: measure(hero, img, drawing) }));
      resize.observe(hero);
    });
    return () => {
      cancel();
      resize?.disconnect();
      worker?.terminate();
      scene.current = null;
      setWebgl(false);
    };
  }, [phone, mirrored]);

  // A new service on show (also while paused): its bars start from the clock, full under reduced motion.
  useEffect(() => {
    syncBars(root.current, reduce ? 1 : clock.current.t / HERO_TURN, running.current);
  }, [shown, reduce]);

  // Draw the still state once the scene is there, when nothing else moves it.
  useEffect(() => {
    if (webgl && still) drawStill();
  }, [webgl, still, drawStill]);

  // A canvas handed to the worker can't be handed over again: a new layout gets new canvases.
  const canvasKey = `${phone ? "phone" : "desk"}-${mirrored ? "mirrored" : "board"}`;

  return (
    <section
      ref={root}
      className="hm-hero"
      data-loop
      data-paused={paused || undefined}
      data-webgl={webgl || undefined}
      data-mirrored={mirrored || undefined}
      aria-labelledby="hero-title"
      onPointerMove={(e) => {
        const box = e.currentTarget.getBoundingClientRect();
        aim.current = [(e.clientX - box.left) / box.width - 0.5, (e.clientY - box.top) / box.height - 0.5];
      }}
      onPointerLeave={() => (aim.current = [0, 0])}
      onFocus={(e) => {
        if (e.target.closest(HOLD_ZONE) && e.target.matches(":focus-visible")) setHeld(true);
      }}
      onBlur={(e) => {
        const next = e.relatedTarget;
        setHeld(next instanceof Element && e.currentTarget.contains(next) && !!next.closest(HOLD_ZONE));
      }}
    >
      <canvas key={`grains-${canvasKey}`} ref={grainCanvas} className="hm-canvas hm-grains" aria-hidden="true" />

      {children}

      {/* The stage holds the photo's place on phones (beside the gallery); on desktop it is the hero. */}
      <div className="hm-stage">
        {/* The ground: the desert photo, and the scene that moves it once loaded. Not a picture to read. */}
        <div className="hm-backdrop" aria-hidden="true" data-backdrop>
          <div className="hm-photo">
            <Image ref={photo} src="/images/ai/home-hourglass.webp" alt="" fill preload sizes="(min-width: 1024px) 125vw, 160vw" />
            <canvas key={`picture-${canvasKey}`} ref={pictureCanvas} className="hm-canvas" />
          </div>
        </div>
        {/* Where the sand drawing stands; the layout places it, the scene reads it. */}
        <div ref={drawingBox} className="hm-drawing" aria-hidden="true" />
        <div ref={collage} className="hm-collage">
          <div className="hm-tilt">
            <div className="hm-plates" aria-hidden="true">
              {[0, 1, 2, 3].map((j) => (
                <div key={j} className="hm-plate" />
              ))}
            </div>
            <div className="hm-sets" aria-hidden="true">
              {services.map((service, i) => (
                <div key={service.slug} className="hm-set" data-on={i === shown || undefined} style={{ zIndex: layers[i] }}>
                  {service.frames.map((frame, j) => (
                    <figure key={frame.src} className={j === 0 ? "hm-fr hm-lg" : "hm-fr hm-sm"}>
                      <div className="hm-ph">
                        {needed.has(i) && (
                          <Image src={frame.src} alt="" fill sizes={j === 0 ? "(min-width: 1024px) 26vw, 160px" : "(min-width: 1024px) 13vw, 1px"} className="object-cover" />
                        )}
                      </div>
                      <figcaption>{frame.caption}</figcaption>
                    </figure>
                  ))}
                </div>
              ))}
            </div>
            <div className="hm-names">
              {services.map((service, i) => (
                <div key={service.slug} className="hm-nm" data-on={i === shown || undefined} inert={i !== shown}>
                  {/* The name repeats the bar below, so only the link is read out. */}
                  <p className="hm-big" aria-hidden="true">
                    {service.name.split(" ").map((word, j) => (
                      <span key={j}>
                        <span className="hm-wm">
                          <span className="hm-wd" style={revealDelay(0.3 + 0.12 * j)}>
                            {word}
                          </span>
                        </span>{" "}
                      </span>
                    ))}
                  </p>
                  <Link href={service.href} className="hm-more">
                    <span className="max-lg:hidden">{explore}</span>
                    <span className="lg:hidden">{exploreOne}</span>
                    <span className="sr-only">: {service.name}</span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="hm-controls">
        {/* Desktop: the six specialties, real links; hover or focus shows each one. */}
        <nav className="hm-index" aria-label={indexLabel}>
          {services.map((service, i) => (
            <Link key={service.slug} href={service.href} data-on={i === shown || undefined} onMouseEnter={() => ask(i)} onMouseLeave={unask} onFocus={() => ask(i)} onBlur={unask}>
              <span className="hm-bar" aria-hidden="true">
                <i />
              </span>
              <span className="hm-name" data-name={service.name}>
                {service.name}
              </span>
            </Link>
          ))}
        </nav>
        {/* Phones: six bars that switch the photo, named for screen readers. */}
        <div className="hm-bars" role="group" aria-label={indexLabel}>
          {services.map((service, i) => (
            <button key={service.slug} type="button" aria-pressed={i === shown} aria-label={service.name} data-on={i === shown || undefined} onClick={() => choose(i)}>
              <span className="hm-bar" aria-hidden="true">
                <i />
              </span>
            </button>
          ))}
        </div>
        <PauseButton playing={!paused} label={paused ? t("play") : t("pause")} onClick={togglePaused} className="hm-pause motion-reduce:hidden" />
      </div>
    </section>
  );
}

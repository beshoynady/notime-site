"use client";

/**
 * A service section's scene, told in steps (Websites & Apps, D325). It moves as soon as a third of it
 * is on screen: the first step's drawing has an opening movement, in the section's own CSS, which
 * waits, plays or is absent by `data-opening` (D328). The steps are counted once most of the scene is
 * on screen, about 5 seconds each, the first one less; it stops at the last and waits off screen.
 * The steps are real buttons: pressing one shows that step and ends the automatic run. Under reduced
 * motion nothing moves by itself, and the last step shows. The drawing is one picture to screen
 * readers, told by `alt`; its CSS reads the current step from `data-step`.
 */
import "./scene-steps.css";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { whenNear } from "@/hooks/use-near";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";
import { loadPictures } from "@/lib/load-pictures";
import { SceneRing } from "./scene-ring";

/** How much of the scene is on screen when it starts to move, and below which it waits. */
export const ARRIVING = 0.35;

/** How much of it is on screen when its steps start to count. */
const IN_VIEW = 0.6;

/** How long each step stays, and the first one, whose words are short, unless the scene sets its own times. */
export const STEP_MS = 5000;
const FIRST_MS = 3000;

/** The opening's speed until most of the scene is on screen, so it isn't over before it is seen. */
const ARRIVING_RATE = 0.5;

type View = "away" | "arriving" | "in";

/** How far the scene has come on screen; one taller than the screen is measured by how much of the screen it fills. */
const viewOf = ({ intersectionRatio, intersectionRect }: IntersectionObserverEntry): View => {
  const shown = Math.max(intersectionRatio, intersectionRect.height / window.innerHeight);
  if (shown >= IN_VIEW) return "in";
  return shown >= ARRIVING ? "arriving" : "away";
};

interface SceneTimes {
  stepMs?: number;
  firstMs?: number;
  /** The step reduced motion shows; the last one unless set. */
  still?: number;
}

/**
 * The current step of the scene that takes the `scene` ref, and `choose`, which a step's button calls.
 * `opening` goes on the scene as `data-opening`: the first step's movement waits or plays. There is
 * none after the first step, by hand, under reduced motion or without script.
 */
export function useSceneSteps<T extends HTMLElement>(count: number, { stepMs = STEP_MS, firstMs = FIRST_MS, still = count - 1 }: SceneTimes = {}) {
  const scene = useRef<T>(null);
  const last = count - 1;
  const [step, setStep] = useState(0);
  const [view, setView] = useState<View>();
  const [byHand, setByHand] = useState(false);

  // Its pictures load a screen ahead, or as soon as a link to its section is pressed or focused. The
  // section is watched: until it is near, what it holds isn't laid out.
  useEffect(() => {
    const el = scene.current;
    const section = el?.closest("section");
    if (!el || !section) return;
    const stop = new AbortController();
    const load = () => {
      stop.abort();
      void loadPictures(el);
    };
    const unwatch = whenNear(section, "100%", load);
    const linked = ({ target }: Event) => {
      if (target instanceof Element && target.closest("a")?.hash === `#${section.id}`) load();
    };
    for (const type of ["pointerdown", "focusin"]) document.addEventListener(type, linked, { signal: stop.signal });
    return () => {
      stop.abort();
      unwatch();
    };
  }, []);

  useEffect(() => {
    if (!scene.current) return;
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!prefersReducedMotion()) return setView(viewOf(entry));
        setStep(still);
        watch.disconnect();
      },
      { threshold: [0, 0.1, 0.2, 0.3, ARRIVING, 0.4, 0.5, IN_VIEW] },
    );
    watch.observe(scene.current);
    return () => watch.disconnect();
  }, [still]);

  useEffect(() => {
    if (view !== "in" || byHand || step === last) return;
    const timer = setTimeout(() => setStep(step + 1), step === 0 ? firstMs : stepMs);
    return () => clearTimeout(timer);
  }, [view, byHand, step, last, stepMs, firstMs]);

  const opening = view && !byHand && step === 0 ? (view === "away" ? "wait" : "play") : undefined;

  useEffect(() => {
    if (opening !== "play") return;
    // The opening may move parts beside the scene's own box, so its section is searched.
    for (const animation of scene.current?.closest("section")?.getAnimations({ subtree: true }) ?? [])
      if (animation instanceof CSSAnimation) animation.updatePlaybackRate(view === "in" ? 1 : ARRIVING_RATE);
  }, [opening, view]);

  const choose = (index: number) => {
    setByHand(true);
    setStep(index);
  };

  return { scene, step, choose, opening };
}

interface SceneStepsProps {
  steps: string[];
  alt: string;
  /** The section's own layout of the drawing and the steps. */
  className?: string;
  /** Steps that are whole sentences: the current one is written, over one dot per step. */
  captions?: boolean;
  /** On phones the steps are numbers in one row, under the current one's name and note. */
  numbered?: boolean;
  /** A line of text under each step's name. */
  notes?: string[];
  /** What happens in each step, the current one's written apart from the buttons. */
  lines?: string[];
  /** An icon before each step's name. */
  icons?: ReactNode[];
  /** The part of the drawing each step is about, by its selector; a ring moves between them. */
  spots?: string[];
  /** How long the first step stays, where it has more to read. */
  firstMs?: number;
  /** How long the others stay, where one plays something longer. */
  stepMs?: number;
  /** What the drawing is an example of, in one plain line over it. */
  example?: string;
  /** The drawing. */
  children: ReactNode;
}

/** The scene with its steps' buttons. */
export function SceneSteps({ steps, alt, className, captions = false, numbered = false, notes, lines, icons, spots, firstMs, stepMs, example, children }: SceneStepsProps) {
  const { scene, step, choose, opening } = useSceneSteps<HTMLDivElement>(steps.length, { firstMs, stepMs });
  const written = captions || numbered ? steps : lines;
  return (
    <div className={cn("scn", numbered && "scn-numbered", className)} data-step={step} data-opening={opening}>
      {example ? (
        <div ref={scene} className="scn-picture">
          <p className="scn-example">{example}</p>
          <div className="scn-room" role="img" aria-label={alt}>
            {children}
          </div>
        </div>
      ) : (
        <div ref={scene} className="scn-picture" role="img" aria-label={alt}>
          {children}
          {spots && <SceneRing scene={scene} spot={spots[step]} />}
        </div>
      )}
      <div className="scn-steps">
        {written && (
          // All of them hold the space, so the buttons stay in place.
          <div className={captions ? "scn-captions" : "scn-lines"} aria-hidden="true">
            {written.map((caption, i) => (
              <span key={caption} data-on={i === step || undefined}>
                {caption}
                {numbered && notes && <small>{notes[i]}</small>}
              </span>
            ))}
          </div>
        )}
        {steps.map((label, i) => (
          <button key={label} type="button" aria-pressed={i === step} aria-label={captions ? label : undefined} onClick={() => choose(i)}>
            {icons?.[i]}
            {captions ? (
              <i />
            ) : (
              <span className="scn-name">
                {label}
                {notes && <small>{notes[i]}</small>}
                {lines && !notes && <span className="sr-only">{lines[i]}</span>}
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}

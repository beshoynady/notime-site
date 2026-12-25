"use client";

/**
 * A service section's scene, told in steps (Websites & Apps, D325). It starts once most of it is on
 * screen, stays about 5 seconds on each step and stops at the last; it waits while it is off screen.
 * The steps are real buttons: pressing one shows that step and ends the automatic run. Under reduced
 * motion nothing moves by itself, and the last step shows. The drawing is one picture to screen
 * readers, told by `alt`; its CSS reads the current step from `data-step`.
 */
import "./scene-steps.css";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { prefersReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/cn";
import { SceneRing } from "./scene-ring";

/** How much of the scene is on screen when it starts, and below which it waits. */
const IN_VIEW = 0.6;

/** How long each step stays, unless the scene sets its own time. */
const STEP_MS = 5000;

/** Whether enough of the scene is on screen; one taller than the screen has to fill most of it. */
const mostlyInView = ({ intersectionRatio, intersectionRect }: IntersectionObserverEntry) =>
  intersectionRatio >= IN_VIEW || intersectionRect.height >= IN_VIEW * window.innerHeight;

/** The current step of the scene that takes the `scene` ref, and `choose`, which a step's button calls. `still` is the step reduced motion shows. */
export function useSceneSteps<T extends HTMLElement>(count: number, stepMs = STEP_MS, still = count - 1) {
  const scene = useRef<T>(null);
  const last = count - 1;
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [byHand, setByHand] = useState(false);

  useEffect(() => {
    if (!scene.current) return;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!prefersReducedMotion()) return setInView(mostlyInView(entry));
        setStep(still);
        view.disconnect();
      },
      { threshold: [0, 0.2, 0.3, 0.4, 0.5, IN_VIEW] },
    );
    view.observe(scene.current);
    return () => view.disconnect();
  }, [still]);

  useEffect(() => {
    if (!inView || byHand || step === last) return;
    const timer = setTimeout(() => setStep(step + 1), stepMs);
    return () => clearTimeout(timer);
  }, [inView, byHand, step, last, stepMs]);

  const choose = (index: number) => {
    setByHand(true);
    setStep(index);
  };

  return { scene, step, choose };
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
  /** The drawing. */
  children: ReactNode;
}

/** The scene with its steps' buttons. */
export function SceneSteps({ steps, alt, className, captions = false, numbered = false, notes, lines, icons, spots, children }: SceneStepsProps) {
  const { scene, step, choose } = useSceneSteps<HTMLDivElement>(steps.length);
  const written = captions || numbered ? steps : lines;
  return (
    <div className={cn("scn", numbered && "scn-numbered", className)} data-step={step}>
      <div ref={scene} className="scn-picture" role="img" aria-label={alt}>
        {children}
        {spots && <SceneRing scene={scene} spot={spots[step]} />}
      </div>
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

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

/** How much of the scene is on screen when it starts, and below which it waits. */
const IN_VIEW = 0.6;

/** How long each step stays. */
const STEP_MS = 5000;

/** The scene's current step for the element that takes `sceneProps`, and `choose`, which a step's button calls. */
export function useSceneSteps<T extends HTMLElement>(count: number) {
  const scene = useRef<T>(null);
  const last = count - 1;
  const [step, setStep] = useState(0);
  const [inView, setInView] = useState(false);
  const [byHand, setByHand] = useState(false);

  useEffect(() => {
    if (!scene.current) return;
    const view = new IntersectionObserver(
      ([entry]) => {
        if (!prefersReducedMotion()) return setInView(entry.intersectionRatio >= IN_VIEW);
        setStep(last);
        view.disconnect();
      },
      { threshold: [0, IN_VIEW] },
    );
    view.observe(scene.current);
    return () => view.disconnect();
  }, [last]);

  useEffect(() => {
    if (!inView || byHand || step === last) return;
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [inView, byHand, step, last]);

  const choose = (index: number) => {
    setByHand(true);
    setStep(index);
  };

  return { step, choose, sceneProps: { ref: scene, "data-step": step } };
}

/** The scene with its steps' buttons; `children` is the drawing, `className` the section's own layout of both. */
export function SceneSteps({ steps, alt, className, children }: { steps: string[]; alt: string; className?: string; children: ReactNode }) {
  const { step, choose, sceneProps } = useSceneSteps<HTMLDivElement>(steps.length);
  return (
    <div className={cn("scn", className)} {...sceneProps}>
      <div className="scn-picture" role="img" aria-label={alt}>
        {children}
      </div>
      <div className="scn-steps">
        {steps.map((label, i) => (
          <button key={label} type="button" aria-pressed={i === step} onClick={() => choose(i)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

"use client";

/**
 * Two versions of one picture with a line between them, told in steps (Websites & Apps' UX section,
 * D325). The line moves by itself with the steps (see `useSceneSteps`), and by hand: it is a range
 * input over the picture, so it can be dragged, or moved with the arrow keys.
 */
import "./compare-steps.css";
import { useState, type CSSProperties, type ReactNode } from "react";
import { useSceneSteps } from "./scene-steps";

interface CompareStepsProps {
  steps: string[];
  /** How much of the new version shows at each step, in percent from the reading side's start. */
  stops: number[];
  alt: string;
  /** What the line does, for the range input. */
  label: string;
  before: ReactNode;
  after: ReactNode;
}

export function CompareSteps({ steps, stops, alt, label, before, after }: CompareStepsProps) {
  const { scene, step, choose, opening } = useSceneSteps<HTMLDivElement>(steps.length);
  // Where the visitor left the line; a step's button gives it back to the steps.
  const [byHand, setByHand] = useState<number>();
  const shown = byHand ?? stops[step];

  const drag = (value: number) => {
    setByHand(value);
    // The step whose stop is nearest is the one the buttons mark.
    const distances = stops.map((stop) => Math.abs(stop - value));
    choose(distances.indexOf(Math.min(...distances)));
  };

  return (
    <div className="scn cmp" data-opening={opening}>
      <div ref={scene} className="scn-picture cmp-picture" data-dragged={byHand !== undefined || undefined} style={{ "--shown": `${shown}%` } as CSSProperties}>
        <div className="cmp-views" role="img" aria-label={alt}>
          {before}
          <div className="cmp-after">{after}</div>
        </div>
        <input type="range" min={0} max={100} value={shown} aria-label={label} onChange={(event) => drag(Number(event.target.value))} />
        <span className="cmp-line" aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
          </svg>
        </span>
      </div>
      <div className="scn-steps">
        {steps.map((name, i) => (
          <button
            key={name}
            type="button"
            aria-pressed={i === step}
            onClick={() => {
              setByHand(undefined);
              choose(i);
            }}
          >
            {name}
          </button>
        ))}
      </div>
    </div>
  );
}

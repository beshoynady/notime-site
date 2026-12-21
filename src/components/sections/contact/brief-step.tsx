/**
 * One step of the brief: a fieldset whose legend is the step's question. Only the current step is
 * shown; the others stay in the form, hidden, so their answers keep their place.
 */
import type { ReactNode } from "react";

export function BriefStep({ step, current, title, children }: { step: number; current: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="q-p" data-step={step} hidden={step !== current}>
      <legend className="q-t">{title}</legend>
      {children}
    </fieldset>
  );
}

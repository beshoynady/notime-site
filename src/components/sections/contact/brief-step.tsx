/**
 * One step of the brief: a fieldset whose legend is the step's question. Only the current step is
 * shown; the others stay in the form, hidden, so their answers keep their place.
 */
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import type { Brief, BriefErrors, BriefField, UpdateBrief } from "@/lib/quote-brief";

/** What every step receives from the brief: its index, the current step, the answers and the errors. */
export interface StepProps {
  step: number;
  current: number;
  brief: Brief;
  errors: BriefErrors;
  onChange: UpdateBrief;
}

/** Turns a field's error key into its sentence in this locale, or undefined when the field is fine. */
export function useErrorText(errors: BriefErrors) {
  const t = useTranslations("contactPage.brief.errors");
  return (field: BriefField) => {
    const error = errors[field];
    return error ? t(error) : undefined;
  };
}

export function BriefStep({ step, current, title, children }: { step: number; current: number; title: string; children: ReactNode }) {
  return (
    <fieldset className="q-p" data-step={step} hidden={step !== current}>
      <legend className="q-t">{title}</legend>
      {children}
    </fieldset>
  );
}

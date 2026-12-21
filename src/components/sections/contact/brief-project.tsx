"use client";

/**
 * Step 2: when the project starts (native radios styled as the prototype's pills, D222.2; arrow
 * keys move between them), then where and what, both optional.
 */
import { useTranslations } from "next-intl";
import { errorId, FieldError, FormField } from "@/components/ui/form-field";
import { START_CHOICES } from "@/lib/quote-brief";
import { BriefStep, useErrorText, type StepProps } from "./brief-step";

const START_ERROR_ID = errorId("q-start");

export function BriefProject({ step, current, brief, errors, onChange }: StepProps) {
  const t = useTranslations("contactPage.brief");
  const error = useErrorText(errors)("start");
  return (
    <BriefStep step={step} current={current} title={t("project.title")}>
      <fieldset className="q-start" aria-describedby={error ? START_ERROR_ID : undefined}>
        <legend className="fld-label">{t("project.start")}</legend>
        <div className="q-when">
          {START_CHOICES.map((choice) => (
            <label key={choice} className="q-ch">
              <input type="radio" name="start" value={choice} className="sr-only" checked={brief.start === choice} onChange={() => onChange("start", choice)} />
              {t(`project.starts.${choice}`)}
            </label>
          ))}
        </div>
        <FieldError id={START_ERROR_ID}>{error}</FieldError>
      </fieldset>
      <FormField
        id="q-place"
        name="place"
        label={t("project.place")}
        optional={t("optional")}
        autoComplete="off"
        placeholder={t("project.placePlaceholder")}
        value={brief.place}
        onChange={(e) => onChange("place", e.target.value)}
      />
      <FormField
        id="q-details"
        name="details"
        multiline
        label={t("project.details")}
        optional={t("optional")}
        placeholder={t("project.detailsPlaceholder")}
        value={brief.details}
        onChange={(e) => onChange("details", e.target.value)}
      />
    </BriefStep>
  );
}

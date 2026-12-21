"use client";

/**
 * Step 2: when the project starts (native radios styled as the prototype's pills, D222.2; arrow
 * keys move between them), then where and what, both optional.
 */
import { useTranslations } from "next-intl";
import { errorId, FieldError, FormField } from "@/components/ui/form-field";
import { START_CHOICES, type Brief, type BriefError } from "@/lib/quote-brief";
import { BriefStep } from "./brief-step";

const START_ERROR_ID = errorId("q-start");

type Update = <K extends keyof Brief>(field: K, value: Brief[K]) => void;

export function BriefProject({ step, current, brief, error, onChange }: { step: number; current: number; brief: Brief; error?: BriefError; onChange: Update }) {
  const t = useTranslations("contactPage.brief");
  return (
    <BriefStep step={step} current={current} title={t("project.title")}>
      <fieldset className="q-start" aria-describedby={error ? START_ERROR_ID : undefined}>
        <legend className="fld-label">{t("project.start")}</legend>
        <div className="q-when">
          {START_CHOICES.map((choice) => (
            <label key={choice} className="q-ch">
              <input
                type="radio"
                name="start"
                value={choice}
                className="sr-only"
                checked={brief.start === choice}
                onChange={() => onChange("start", choice)}
                data-invalid={error ? true : undefined}
              />
              {t(`project.starts.${choice}`)}
            </label>
          ))}
        </div>
        <FieldError id={START_ERROR_ID}>{error && t(`errors.${error}`)}</FieldError>
      </fieldset>
      <FormField
        id="q-place"
        label={t("project.place")}
        optional={t("optional")}
        autoComplete="address-level2"
        placeholder={t("project.placePlaceholder")}
        value={brief.place}
        onChange={(e) => onChange("place", e.target.value)}
      />
      <FormField
        id="q-details"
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

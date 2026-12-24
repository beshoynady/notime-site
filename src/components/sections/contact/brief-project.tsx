"use client";

/**
 * Step 2: whether the project has a fixed day (with its date when it has one), when it starts,
 * then where and what. All of it is optional except the date once "a fixed date" is chosen
 * (owner, 2026-12-23). The choices are native radios styled as the prototype's pills (D222.2);
 * arrow keys move between them.
 */
import { useTranslations } from "next-intl";
import { FormField } from "@/components/ui/form-field";
import { DEADLINE_CHOICES, localToday, START_CHOICES } from "@/lib/quote-brief";
import { BriefStep, useErrorText, type StepProps } from "./brief-step";

/**
 * One question answered with pills, marked optional: a fieldset whose legend is the question, with
 * an optional line under it. `labels` names each choice; `choices` gives their order.
 */
function PillChoice<C extends string>({
  name,
  question,
  hint,
  choices,
  labels,
  value,
  onChange,
}: {
  name: string;
  question: string;
  hint?: string;
  choices: readonly C[];
  labels: Record<C, string>;
  value: C | "";
  onChange: (choice: C) => void;
}) {
  const t = useTranslations("contactPage.brief");
  const hintId = `q-${name}-hint`;
  return (
    <fieldset className="q-pills" aria-describedby={hint ? hintId : undefined}>
      <legend className="fld-label">
        {question} <em>{t("optional")}</em>
      </legend>
      {hint && (
        <p id={hintId} className="q-h q-sub">
          {hint}
        </p>
      )}
      <div className="q-when">
        {choices.map((choice) => (
          <label key={choice} className="q-ch">
            <input type="radio" name={name} value={choice} className="sr-only" checked={value === choice} onChange={() => onChange(choice)} />
            {labels[choice]}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function BriefProject({ step, current, brief, errors, onChange }: StepProps) {
  const t = useTranslations("contactPage.brief");
  const dateError = useErrorText(errors)("date");
  return (
    <BriefStep step={step} current={current} title={t("project.title")}>
      <PillChoice
        name="deadline"
        question={t("project.deadline")}
        hint={t("project.deadlineHint")}
        choices={DEADLINE_CHOICES}
        labels={t.raw("project.deadlines")}
        value={brief.deadline}
        onChange={(choice) => onChange("deadline", choice)}
      />
      {brief.deadline === "fixed" && (
        <div className="q-date">
          <FormField
            id="q-date"
            name="date"
            type="date"
            label={t("project.date")}
            min={localToday()}
            required
            error={dateError}
            value={brief.date}
            onChange={(e) => onChange("date", e.target.value)}
          />
        </div>
      )}
      <PillChoice
        name="start"
        question={t("project.start")}
        choices={START_CHOICES}
        labels={t.raw("project.starts")}
        value={brief.start}
        onChange={(choice) => onChange("start", choice)}
      />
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

"use client";

/**
 * Step 1: the six specialties and the whole project as tiles. Each tile is a native checkbox
 * inside its label (D222.2), so Tab and Space work as usual; the box drawn in the tile shows its state.
 */
import { useLocale, useTranslations } from "next-intl";
import { errorId, FieldError } from "@/components/ui/form-field";
import { listSpecialties } from "@/content/specialties";
import type { Locale } from "@/lib/locale";
import { NEEDS, type Need } from "@/lib/quote-brief";
import { BriefStep, useErrorText, type StepProps } from "./brief-step";

const ERROR_ID = errorId("q-needs");

export function BriefServices({ step, current, brief, errors, onChange }: StepProps) {
  const t = useTranslations("contactPage.brief");
  const error = useErrorText(errors)("needs");
  const needs = brief.needs;
  const locale = useLocale() as Locale;
  const tiles = [
    ...listSpecialties().map((s) => ({ need: s.slug as Need, name: s.name[locale], line: s.line[locale] })),
    { need: "whole" as Need, name: t("services.whole"), line: t("services.wholeLine") },
  ];

  /** Adds or removes a tile, keeping the tile order. */
  const toggle = (need: Need, on: boolean) =>
    onChange(
      "needs",
      NEEDS.filter((n) => (n === need ? on : needs.includes(n))),
    );

  return (
    <BriefStep step={step} current={current} title={t("services.title")}>
      <p className="q-h">{t("services.hint")}</p>
      <div className="q-tiles">
        {tiles.map((tile) => (
          <label key={tile.need} className="q-tile">
            <input
              type="checkbox"
              name="needs"
              value={tile.need}
              className="sr-only"
              checked={needs.includes(tile.need)}
              onChange={(e) => toggle(tile.need, e.target.checked)}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? ERROR_ID : undefined}
            />
            <i aria-hidden="true" />
            <b>{tile.name}</b>
            <span>{tile.line}</span>
          </label>
        ))}
      </div>
      <FieldError id={ERROR_ID}>{error}</FieldError>
    </BriefStep>
  );
}

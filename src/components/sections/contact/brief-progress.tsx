"use client";

/** The three-step progress at the top of the brief card: the current and finished steps are named for screen readers too. */
import { useTranslations } from "next-intl";
import { cn } from "@/lib/cn";

const STEPS = ["services", "project", "details"] as const;

export function BriefProgress({ step }: { step: number }) {
  const t = useTranslations("contactPage.brief");
  return (
    <ol className="q-steps" aria-label={t("progressLabel")}>
      {STEPS.map((key, i) => (
        <li key={key} className={cn(i === step && "is-on", i < step && "is-done")} aria-current={i === step ? "step" : undefined}>
          <b className="lat">{i + 1}</b>
          <span>{t(`steps.${key}`)}</span>
          {i < step && <span className="sr-only"> {t("steps.done")}</span>}
        </li>
      ))}
    </ol>
  );
}

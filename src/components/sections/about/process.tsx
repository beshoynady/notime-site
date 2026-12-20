/**
 * The process: strategy, creative, production and delivery, joined by a line that draws itself as
 * the section scrolls through (AboutMotion scrubs it on desktop). The Arabic line is the English
 * one mirrored, so it draws from the right. Phones show a straight line down the steps.
 */
import { useLocale, useTranslations } from "next-intl";
import { NextDune } from "@/components/ui/dune-edge";
import type { Locale } from "@/lib/locale";
import { revealDelay } from "@/lib/reveal";

/** The hand-drawn line through the four dots, per reading direction (1248×40, from the prototype). */
const line: Record<Locale, string> = {
  en: "M10,10 C200,34 330,-14 520,14 C700,40 860,-10 1040,16 C1130,28 1190,20 1240,12",
  ar: "M1238,10 C1048,34 918,-14 728,14 C548,40 388,-10 208,16 C118,28 58,20 8,12",
};

/** The four steps, in order (their copy is under aboutPage.process.steps). */
const steps = ["strategy", "creative", "production", "delivery"] as const;

export function AboutProcess() {
  const t = useTranslations("aboutPage.process");
  const locale = useLocale() as Locale;
  return (
    <section className="ab-sec ab-proc" data-reveal aria-labelledby="process-title">
      <div className="ab-box">
        <h2 id="process-title" className="ab-h2 rv">
          {t("title")}
        </h2>
        <div className="ab-steps">
          <svg viewBox="0 0 1248 40" preserveAspectRatio="none" aria-hidden="true">
            <path d={line[locale]} pathLength={1} />
          </svg>
          <ol>
            {steps.map((step, i) => (
              <li key={step} className="rv" style={revealDelay(0.09 * (i + 1))}>
                <i aria-hidden="true" />
                <small className="lat">{String(i + 1).padStart(2, "0")}</small>
                <h3>{t(`steps.${step}.name`)}</h3>
                <p>{t(`steps.${step}.text`)}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
      <NextDune ground="champagne" />
    </section>
  );
}

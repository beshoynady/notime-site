/**
 * "From first idea to launch day": the six specialties as six stages of one project. On desktop
 * a line draws across the board and each stage lights up as the line reaches it; on phones the
 * stages stand in a column on a straight line.
 */
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionDune } from "@/components/ui/dune-edge";
import { journey } from "@/content/home";
import { specialtyName } from "@/content/specialties";
import type { Locale } from "@/lib/locale";
import { revealDelay } from "@/lib/reveal";

export function Journey() {
  const t = useTranslations("home.journey");
  const locale = useLocale() as Locale;
  const quote = (className: string) => (
    <ButtonLink href="/contact" className={className}>
      {t("quote")}
    </ButtonLink>
  );

  return (
    <section className="hm-sec hm-jr bg-champagne" data-reveal aria-labelledby="journey-title">
      <SectionDune shape="ripple" ground="champagne" phone over />
      <div className="hm-board">
        <div className="hm-jr-head">
          <h2 id="journey-title" className="hm-h2 rv" style={revealDelay(0.08)}>
            {t("title")}
          </h2>
          <div className="hm-jr-side">
            <p className="hm-lead rv" style={revealDelay(0.2)}>
              {t("lead")}
            </p>
            <div className="hm-acts rv hidden lg:block" style={revealDelay(0.35)}>
              {quote("px-6 hover:bg-cocoa")}
            </div>
          </div>
        </div>
        <svg className="hm-jr-line" viewBox="0 0 1440 130" preserveAspectRatio="none" aria-hidden="true">
          <path pathLength={1} d="M1500,60 C1400,60 1320,40 1240,40 S1100,90 1032,90 S900,40 824,40 S690,90 616,90 S480,40 408,40 S270,90 200,90 S40,70 -60,70" />
        </svg>
        <ol className="hm-steps">
          {journey.map((step, i) => (
            <li key={i} className="hm-step rv" style={{ ...revealDelay(0.85 + 0.32 * i), "--n": i } as CSSProperties}>
              <small className="lat">{String(i + 1).padStart(2, "0")}</small>
              <h3>{step.title[locale]}</h3>
              <p>{step.text[locale]}</p>
              <span className="hm-step-tag">{specialtyName(step.specialty)[locale]}</span>
            </li>
          ))}
        </ol>
        {quote("min-h-[52px] w-full text-base lg:hidden")}
      </div>
    </section>
  );
}

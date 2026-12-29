/**
 * The About hero: label, the heading (the page's LCP, shown at once), the lead, two figures (nine
 * markets, D219, D352; 360° services) and two buttons, beside the 3D NO TIME logo (D243). On phones the
 * logo stands above the text; a pause button in the corner stops its float and turn (D244). The
 * text plays a CSS entrance on load, so it never waits for JavaScript.
 */
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";
import { ArrowIcon } from "@/components/ui/icons";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { revealStep } from "@/lib/reveal";
import { Logo3D } from "./logo-mark";

export function AboutHero() {
  const t = useTranslations("aboutPage.hero");
  const header = useTranslations("header");
  return (
    <section className="ab-hero" data-loop aria-labelledby="about-title">
      <ContourLayer className="ab-contours" />
      <div className="ab-box ab-hero-in">
        <div>
          <p className="ab-lab ab-in">{t("label")}</p>
          <h1 id="about-title" className="ab-h1 ab-in" style={revealStep(1)}>
            {t("title")}
          </h1>
          <p className="ab-lead ab-in" style={revealStep(2)}>
            {t("lead")}
          </p>
          <div className="ab-stats ab-in" style={revealStep(3)}>
            <div>
              <b className="lat">{t("marketsValue")}</b>
              <span>{t("markets")}</span>
            </div>
            <div>
              <b className="lat">{t("servicesValue")}</b>
              <span>{t("services")}</span>
            </div>
          </div>
          <div className="ab-acts ab-in" style={revealStep(4)}>
            <ButtonLink href="/contact" size="lg" className="ab-btn">
              {header("quote")}
            </ButtonLink>
            <ButtonLink href="/work" variant="outline" size="lg" className="ab-btn">
              {t("seeWork")}
              <ArrowIcon size={16} />
            </ButtonLink>
          </div>
        </div>
        <Logo3D />
      </div>
      <LoopToggle className="ab-loop-btn" />
    </section>
  );
}

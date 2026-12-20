/**
 * The About hero: label, the heading (the page's LCP, shown at once), the lead, two figures (eight
 * markets, D219; 360° services) and two buttons, beside the copper 3D NO (D220). On phones the NO
 * stands above the text. The text plays a CSS entrance on load, so it never waits for JavaScript.
 */
import { useTranslations } from "next-intl";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";
import { ArrowIcon } from "@/components/ui/icons";
import { Link } from "@/i18n/navigation";
import { revealDelay } from "@/lib/reveal";
import { NoMark3D } from "./no-mark";

/** The prototype's reveal steps: each next item waits 90ms more. */
const step = (n: number) => revealDelay(n * 0.09);

export function AboutHero() {
  const t = useTranslations("aboutPage.hero");
  const header = useTranslations("header");
  return (
    <section className="ab-hero" data-loop aria-labelledby="about-title">
      <ContourLayer className="ab-contours" />
      <div className="ab-box ab-hero-in">
        <div>
          <p className="ab-lab ab-in">{t("label")}</p>
          <h1 id="about-title" className="ab-h1 ab-in" style={step(1)}>
            {t("title")}
          </h1>
          <p className="ab-lead ab-in" style={step(2)}>
            {t("lead")}
          </p>
          <div className="ab-stats ab-in" style={step(3)}>
            <div>
              <b className="lat">{t("marketsValue")}</b>
              <span>{t("markets")}</span>
            </div>
            <div>
              <b className="lat">{t("servicesValue")}</b>
              <span>{t("services")}</span>
            </div>
          </div>
          <div className="ab-acts ab-in" style={step(4)}>
            <ButtonLink href="/contact" size="lg" className="ab-btn">
              {header("quote")}
            </ButtonLink>
            <Link href="/work" className={buttonClass("outline", "lg", "ab-btn")}>
              {t("seeWork")}
              <ArrowIcon size={16} />
            </Link>
          </div>
        </div>
        <NoMark3D />
      </div>
    </section>
  );
}

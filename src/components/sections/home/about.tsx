/**
 * "About NO TIME": the statement beside the lead, the body, two figures (nine markets, D219, D352;
 * 360° services) and a link to About. It rises over the hero on its dune edge.
 */
import { useTranslations } from "next-intl";
import { SectionDune } from "@/components/ui/dune-edge";
import { MoreLink } from "@/components/ui/more-link";
import { revealDelay } from "@/lib/reveal";

export function About() {
  const t = useTranslations("home.about");
  return (
    <section className="hm-sec hm-about bg-champagne" data-reveal aria-labelledby="about-title">
      <SectionDune shape="swell" ground="champagne" />
      <div className="hm-about-in">
        <div>
          <p className="hm-lab rv">{t("label")}</p>
          <h2 id="about-title" className="hm-h2 rv" style={revealDelay(0.08)}>
            {t("statement")}
          </h2>
        </div>
        <div>
          <p className="hm-lead hm-lead-1 rv" style={revealDelay(0.2)}>
            {t("lead")}
          </p>
          <p className="hm-lead rv" style={revealDelay(0.2)}>
            {t("body")}
          </p>
          <div className="hm-stats">
            <div className="hm-stat rv" style={revealDelay(0.32)}>
              <b className="lat">{t("marketsValue")}</b>
              <span>{t("markets")}</span>
            </div>
            <div className="hm-stat rv" style={revealDelay(0.42)}>
              <b className="lat">{t("servicesValue")}</b>
              <span>{t("services")}</span>
            </div>
          </div>
          <MoreLink href="/about" className="hm-more-l rv" style={revealDelay(0.52)}>
            {t("more")}
          </MoreLink>
        </div>
      </div>
    </section>
  );
}

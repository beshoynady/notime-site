/**
 * The eight markets on About: the shared markets map (D219) beside About's own heading and lead.
 * The map is the same component as on Home; about.css only sets its size and its champagne plane.
 */
import { useTranslations } from "next-intl";
import { MarketsMap } from "@/components/sections/markets-map/markets-map";
import { revealDelay } from "@/lib/reveal";

export function AboutMarkets() {
  const t = useTranslations("aboutPage.markets");
  return (
    <section className="ab-sec ab-mk" data-reveal data-loop aria-labelledby="markets-title">
      <div className="ab-box ab-mk-in">
        <div>
          <h2 id="markets-title" className="ab-h2 rv">
            {t("title")}
          </h2>
          <p className="ab-lead rv" style={revealDelay(0.09)}>
            {t("lead")}
          </p>
        </div>
        <MarketsMap />
      </div>
    </section>
  );
}

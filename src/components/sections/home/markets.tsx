/**
 * The eight markets (D219): "Based in Dubai, working wherever you are", beside the 3D map.
 * This replaces the old moving strip of country names.
 */
import { useTranslations } from "next-intl";
import { SectionDune } from "@/components/ui/dune-edge";
import { MarketsMap } from "@/components/sections/markets-map/markets-map";

export function Markets() {
  const t = useTranslations("home.markets");
  return (
    <section className="hm-sec hm-km bg-champagne" data-loop aria-labelledby="markets-title">
      <SectionDune shape="drift" ground="champagne" />
      <div className="hm-km-in">
        <div>
          <h2 id="markets-title" className="hm-h2">
            {t("title")}
          </h2>
          <p className="hm-lead">{t("lead")}</p>
        </div>
        <MarketsMap />
      </div>
    </section>
  );
}

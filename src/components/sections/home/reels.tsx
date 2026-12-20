/**
 * Reels: four of NO TIME's own reels. The first plays by itself while in view; the others play
 * on hover (in view on touch screens). Every reel pauses when it leaves the screen, and none
 * loads before it comes near. The row rises in as it scrolls up (desktop).
 */
import { useLocale, useTranslations } from "next-intl";
import { InViewVideo } from "@/components/ui/in-view-video";
import { SectionDune } from "@/components/ui/dune-edge";
import { ScrollRail } from "@/components/ui/scroll-rail";
import { reels } from "@/content/home";
import type { Locale } from "@/lib/locale";

export function Reels() {
  const t = useTranslations("home.reels");
  const locale = useLocale() as Locale;

  return (
    <section className="hm-sec hm-reels bg-ivory" aria-labelledby="reels-title">
      <SectionDune shape="crest" ground="ivory" phone />
      <div className="hm-board">
        <div className="hm-reels-head" data-rise="15">
          <h2 id="reels-title" className="hm-h2">
            {t("title")}
          </h2>
          <p className="hm-lead">{t("lead")}</p>
        </div>
        <ScrollRail className="hm-reels-row" label={t("rail")}>
          {reels.map((reel, i) => (
            <figure key={reel.video} className="hm-reel" data-rise={17 + 7 * i} data-video-hover>
              <div className="hm-vid" data-badge={i > 0 || undefined}>
                <InViewVideo src={reel.video} poster={reel.poster} play={i === 0 ? "auto" : "hover"} toggleClassName="end-2.5 top-2.5" />
              </div>
              <figcaption>
                <b className={reel.title.en === reel.title.ar ? "lat" : undefined}>{reel.title[locale]}</b>
                <span>{reel.line[locale]}</span>
              </figcaption>
            </figure>
          ))}
        </ScrollRail>
      </div>
    </section>
  );
}

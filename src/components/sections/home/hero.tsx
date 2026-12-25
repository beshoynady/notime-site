/**
 * Home hero: the hourglass (owner, D299). A glass hourglass stands in the desert; its sand falls and
 * piles into a drawing of the specialty on show, beside a gallery of that specialty's photos and a
 * bar of the six. The title, lead and buttons are plain server HTML (the title is the page's main
 * text and reads with JavaScript off); `HeroShow` adds the picture, the gallery, the bar and the sand.
 */
import "./hero.css";
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { heroSets } from "@/content/home";
import { specialtyHref, specialtyName } from "@/content/specialties";
import type { Locale } from "@/lib/locale";
import { HeroShow, type HeroService } from "./hero-show";

export function Hero() {
  const t = useTranslations("home.hero");
  const locale = useLocale() as Locale;
  const services: HeroService[] = heroSets.map((set) => ({
    slug: set.slug,
    name: specialtyName(set.slug)[locale],
    href: specialtyHref(set.slug),
    frames: set.frames.map((frame) => ({ src: frame.src, caption: frame.caption[locale] })),
  }));

  return (
    <HeroShow services={services} explore={t("explore")} exploreOne={t("exploreOne")} indexLabel={t("index")} mirrored={locale !== "ar"}>
      <div className="hm-text">
        <h1 id="hero-title" className="hm-title">
          <span className="hm-ln">
            <span>{t("title1")}</span>
          </span>{" "}
          <span className="hm-ln">
            <span className="hm-gold">{t("title2")}</span>
          </span>
        </h1>
        <p className="hm-lead">{t("lead")}</p>
        <div className="hm-acts">
          <ButtonLink href="/contact" size="lg" className="btn-fill">
            {t("start")}
          </ButtonLink>
          <ButtonLink href="/work" variant="outline" size="lg" className="btn-fill">
            {t("work")}
          </ButtonLink>
        </div>
      </div>
    </HeroShow>
  );
}

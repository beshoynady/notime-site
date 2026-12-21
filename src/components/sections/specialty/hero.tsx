/**
 * A specialty page's hero: the breadcrumb, the specialty's name (the page's LCP, shown at once),
 * the lead and two buttons (the quote, with the specialty chosen, and down to the services),
 * beside the film. On phones the film comes first. The text rises in with CSS alone, so it never
 * waits for script. A dune at the foot rises into "the way".
 */
import { useTranslations } from "next-intl";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";
import { NextDune } from "@/components/ui/dune-edge";
import { ArrowIcon } from "@/components/ui/icons";
import type { Specialty } from "@/content/specialties";
import { quoteHref, type SpecialtyPage } from "@/content/specialty-pages";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { revealStep } from "@/lib/reveal";
import { HeroFilm } from "./hero-film";
import { SERVICES_ID } from "./services-story";

export function SpecialtyHero({ specialty, page, locale }: { specialty: Specialty; page: SpecialtyPage; locale: Locale }) {
  const t = useTranslations("specialtyPage");
  const { hero } = page;
  return (
    <section className="sp-hero" aria-labelledby="sp-title">
      <ContourLayer className="sp-contours" />
      <div className="sp-box sp-hero-in">
        <div>
          <nav className="sp-crumbs sp-in" aria-label={t("crumbsLabel")}>
            <Link href="/#specialties">{t("services")}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{specialty.name[locale]}</span>
          </nav>
          <h1 id="sp-title" className="sp-h1 sp-in" style={revealStep(1)}>
            {specialty.name[locale]}
          </h1>
          <p className="sp-lead sp-in" style={revealStep(2)}>
            {hero.lead[locale]}
          </p>
          <div className="sp-acts sp-in" style={revealStep(3)}>
            <ButtonLink href={quoteHref(specialty.slug)} size="lg" className="sp-btn">
              {hero.quote[locale]}
            </ButtonLink>
            <a href={`#${SERVICES_ID}`} className={buttonClass("outline", "lg", "sp-btn")}>
              {hero.browse[locale]}
              {/* Points down in both languages, as on the board. */}
              <ArrowIcon size={16} className="rotate-90 rtl:scale-x-100" />
            </a>
          </div>
        </div>
        <HeroFilm video={hero.film.video} poster={hero.film.poster} captions={hero.film.captions.map((c) => c[locale])} replayLabel={t("replay")} />
      </div>
      <NextDune ground="champagne" />
    </section>
  );
}

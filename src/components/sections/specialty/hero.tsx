/**
 * A specialty page's hero: the breadcrumb, the specialty's name (the page's LCP, shown at once),
 * the lead and two buttons (the quote, with the specialty chosen, and down to the services, or to their list),
 * beside the film. Below 1024px the film stands between the title and the lead (D329). The text rises in with CSS alone, so it never
 * waits for script. It meets "the way" on a straight edge, as the board shows (D271).
 */
import { useTranslations } from "next-intl";
import type { ReactNode } from "react";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";
import { ArrowIcon } from "@/components/ui/icons";
import type { Specialty } from "@/content/specialties";
import type { SpecialtyCopy, SpecialtyPage } from "@/content/specialty-pages";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { quoteHref } from "@/lib/quote-brief";
import { revealStep } from "@/lib/reveal";
import { HeroFilm } from "./hero-film";
import { SERVICES_ID } from "./frame-parts";
import { LIST_ID } from "./services-list";

interface HeroProps {
  specialty: Specialty;
  film: SpecialtyPage["film"];
  /** A drawn film's scene, from the page's own module; a clip has none. */
  scene?: ReactNode;
  /** The page's living ground, if it has one; otherwise the still contour lines. */
  ground?: ReactNode;
  /** The hero's copy, in the page's language. */
  copy: SpecialtyCopy["hero"];
  locale: Locale;
}

export function SpecialtyHero({ specialty, film, scene, ground, copy, locale }: HeroProps) {
  const t = useTranslations("specialtyPage");
  return (
    <section className="sp-hero" aria-labelledby="sp-title">
      {ground ?? <ContourLayer className="sp-contours" />}
      <div className="sp-box sp-hero-in">
        <div className="sp-hero-text">
          <nav className="sp-crumbs sp-in" aria-label={t("crumbsLabel")}>
            <Link href="/#specialties">{t("services")}</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{specialty.name[locale]}</span>
          </nav>
          <h1 id="sp-title" className="sp-h1 sp-in" style={revealStep(1)}>
            {specialty.name[locale]}
          </h1>
          {copy.promise && (
            <p className="sp-promise sp-in" style={revealStep(1)}>
              {copy.promise}
            </p>
          )}
          <p className="sp-lead sp-in" style={revealStep(2)}>
            {copy.lead}
          </p>
          <div className="sp-acts sp-in" style={revealStep(3)}>
            <ButtonLink href={quoteHref(specialty.slug)} size="lg" className="sp-btn">
              {copy.quote}
            </ButtonLink>
            <a href={`#${copy.list ? LIST_ID : SERVICES_ID}`} className={buttonClass("outline", "lg", "sp-btn")}>
              {copy.browse}
              {/* Points down in both languages, as on the board. */}
              <ArrowIcon size={16} className="rotate-90 rtl:scale-x-100" />
            </a>
          </div>
        </div>
        <HeroFilm film={film} scene={scene} captions={copy.captions} replayLabel={t("replay")} />
      </div>
    </section>
  );
}

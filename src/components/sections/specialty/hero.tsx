/**
 * A specialty page's hero: the breadcrumb, the specialty's name (the page's LCP, shown at once),
 * the lead and two buttons (the quote, with the specialty chosen, and down to the services),
 * beside the film. On phones the film comes first. The text rises in with CSS alone, so it never
 * waits for script. It meets "the way" on a straight edge, as the board shows (D271).
 */
import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";
import { ArrowIcon } from "@/components/ui/icons";
import type { Specialty } from "@/content/specialties";
import type { FilmData, SpecialtyCopy, SpecialtyPage } from "@/content/specialty-pages";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { quoteHref } from "@/lib/quote-brief";
import { revealStep } from "@/lib/reveal";
import { HeroFilm } from "./hero-film";
import { SERVICES_ID } from "./services-story";

/** Marketing & Social Media's scene, from its own module (so no other page downloads it). */
const BrandSheet = dynamic(() => import("./pages/marketing-brand").then((page) => page.BrandSheet));

/** The scene a drawn film shows, with its words; a clip has none. */
function sceneFor(film: FilmData, words: Record<string, string> = {}) {
  switch (film.kind) {
    case "video":
      return undefined;
    case "brand-sheet":
      return <BrandSheet film={film} words={words} />;
  }
}

interface HeroProps {
  specialty: Specialty;
  film: SpecialtyPage["film"];
  /** The hero's copy, in the page's language. */
  copy: SpecialtyCopy["hero"];
  locale: Locale;
}

export function SpecialtyHero({ specialty, film, copy, locale }: HeroProps) {
  const t = useTranslations("specialtyPage");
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
            {copy.lead}
          </p>
          <div className="sp-acts sp-in" style={revealStep(3)}>
            <ButtonLink href={quoteHref(specialty.slug)} size="lg" className="sp-btn">
              {copy.quote}
            </ButtonLink>
            <a href={`#${SERVICES_ID}`} className={buttonClass("outline", "lg", "sp-btn")}>
              {copy.browse}
              {/* Points down in both languages, as on the board. */}
              <ArrowIcon size={16} className="rotate-90 rtl:scale-x-100" />
            </a>
          </div>
        </div>
        <HeroFilm
          kind={film.kind}
          video={film.kind === "video" ? { src: film.video, poster: film.poster } : undefined}
          scene={sceneFor(film, copy.scene)}
          captions={copy.captions}
          replayLabel={t("replay")}
        />
      </div>
    </section>
  );
}

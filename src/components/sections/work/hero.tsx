/**
 * The Work page's opening: the projects' photos circle the headline and turn over as they pass the
 * sides, above a list of the projects that jumps to each one. photo-ring.ts turns the ring; pointing
 * at a project's name brings its photo to the front.
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { ringPhotos, workSlugs } from "@/content/work";
import type { Locale } from "@/lib/locale";

/** A photo's size at the front of the ring, where it is up to 1.4 times its own width. */
const frontSize = (width: number) => `${Math.round(width * 1.4)}px`;

/** The three faint orbits behind the photos: half width, half height and strength. */
const orbits = [
  [598, 224, 0.5],
  [740, 290, 0.3],
  [900, 380, 0.2],
];

export function WorkHero() {
  const t = useTranslations("workPage");
  const locale = useLocale() as Locale;
  return (
    <section className="wk-hero" data-loop aria-labelledby="work-title">
      <div className="wk-space">
        <svg className="wk-orbits" viewBox="0 0 1440 690" preserveAspectRatio="xMidYMid slice" fill="none" stroke="currentColor" aria-hidden="true">
          {orbits.map(([rx, ry, opacity]) => (
            <ellipse key={rx} cx="720" cy="345" rx={rx} ry={ry} strokeOpacity={opacity} />
          ))}
        </svg>
        {ringPhotos.map(({ project, width, front, back }) => (
          <div key={front.src} className="wk-card" data-project={project} style={{ "--w": width } as CSSProperties}>
            <Image src={front.src} alt={front.alt[locale]} width={front.width} height={front.height} sizes={frontSize(width)} />
            <Image src={back.src} alt="" width={back.width} height={back.height} sizes={frontSize(width)} />
          </div>
        ))}
        <div className="wk-say">
          <h1 id="work-title">{t("hero.title")}</h1>
          <p className="wk-message">{t("hero.lead")}</p>
        </div>
        <LoopToggle className="wk-toggle" />
      </div>
      <nav className="wk-box" aria-label={t("hero.projects")}>
        <ul className="wk-list">
          {workSlugs.map((slug) => (
            <li key={slug}>
              <a href={`#${slug}`} data-show={slug}>
                {t(`projects.${slug}.name`)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

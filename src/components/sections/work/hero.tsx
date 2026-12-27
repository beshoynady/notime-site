/**
 * The Work page's opening (D350): one slow film of a venue by the sea, seen whole, with the headline
 * inside the picture on its plain wall, then the projects' names, which jump to each one. The film
 * belongs to no project, so it is decoration. Arabic mirrors the picture, never the words.
 * hero-headline.ts brings the headline in; one button stops the film and the leaf shadow.
 */
import Image from "next/image";
import { useTranslations } from "next-intl";
import { InViewVideo } from "@/components/ui/in-view-video";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { workSlugs } from "@/content/work";

export function WorkHero() {
  const t = useTranslations("workPage");
  return (
    <section className="wk-hero" data-loop aria-labelledby="work-title">
      <div className="wk-stage" data-fit-box>
        <div className="wk-scene" aria-hidden="true">
          <div className="wk-film">
            {/* The film's first frame, on screen until the film can play. */}
            <Image src="/images/ai/work-hero-venue.webp" alt="" fill sizes="(min-width: 1024px) 100vw, 201vw" loading="eager" fetchPriority="high" />
            <InViewVideo src="/video/ai/work-hero-venue.webm" followLoop />
          </div>
          <div className="wk-wash" />
        </div>
        <div className="wk-say">
          <h1 id="work-title">{t.rich("hero.title", { line: (words) => <span>{words}</span> })}</h1>
        </div>
        <div className="wk-scene wk-shade" aria-hidden="true">
          <div>
            <Image src="/images/ai/work-hero-shadow.webp" alt="" width={1056} height={448} sizes="(min-width: 1024px) 70vw, 150vw" loading="eager" />
          </div>
        </div>
        <LoopToggle className="wk-toggle" />
      </div>
      <nav className="wk-names" aria-label={t("hero.projects")}>
        <ul className="wk-list">
          {workSlugs.map((slug) => (
            <li key={slug}>
              <a href={`#${slug}`}>{t(`projects.${slug}.name`)}</a>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}

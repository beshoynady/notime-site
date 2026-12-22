/**
 * The services as one story (D209). On desktop the texts run down the start side beside a rail
 * with a stop per service, and the frames hold still in the middle of the screen on the end side:
 * each service's text comes into focus as it passes (the others dim) and its frame slides up over
 * the last one, which steps back. On phones each frame holds at the top while its text passes
 * under it. The holding is CSS `sticky`; SpecialtyMotion sets which service is current and fills
 * the rail. Without that (reduced motion, no script) each frame sits beside, or above, its text.
 * Each service's text carries its menu anchor, so the mega menu's links land on it.
 */
import type { CSSProperties } from "react";
import type { Specialty } from "@/content/specialties";
import { captionVisual, type SpecialtyCopy, type SpecialtyPage } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";
import { serviceNumeral } from "@/lib/numerals";
import { revealStep } from "@/lib/reveal";
import { ServiceFrame } from "./frame-visuals";
import type { PageKinds } from "./frame-parts";

/** The id of the services section (the hero's "See the six services" button jumps to it). */
export const SERVICES_ID = "services";

interface ServicesStoryProps {
  specialty: Specialty;
  stories: SpecialtyPage["stories"];
  arabicDigits?: boolean;
  /** The section's copy, in the page's language: the title, the lead and each story's text by anchor. */
  copy: SpecialtyCopy["services"];
  locale: Locale;
  /** Draws the frames of the page's own kinds. */
  PageVisual: PageKinds["Visual"];
}

export function ServicesStory({ specialty, stories, arabicDigits, copy, locale, PageVisual }: ServicesStoryProps) {
  return (
    <section id={SERVICES_ID} className="sp-sec sp-sv" aria-labelledby="sp-sv-title">
      <div className="sp-box">
        <div data-reveal>
          <h2 id="sp-sv-title" className="sp-h2 rv">
            {copy.title}
          </h2>
          <p className="sp-lead rv" style={revealStep(1)}>
            {copy.lead}
          </p>
        </div>
        <div className="sp-story" data-story>
          <div className="sp-rail" aria-hidden="true">
            <b />
          </div>
          {stories.map((story, i) => {
            const title = specialty.services.find((s) => s.anchor === story.anchor)?.title[locale];
            const text = copy.stories[story.anchor];
            return (
              // A row is only a wrapper (display: contents): its text and frame sit in the story's
              // own grid, so every frame can hold until the story ends.
              <div key={story.anchor} className="sp-row">
                <article id={story.anchor} className="sp-tx" data-story-text data-reveal aria-labelledby={`${story.anchor}-title`} style={{ "--o": i * 2 + 1 } as CSSProperties}>
                  <span className="sp-num lat rv" aria-hidden="true">
                    {serviceNumeral(i, locale, arabicDigits)}
                  </span>
                  <h3 id={`${story.anchor}-title`} className="rv" style={revealStep(1)}>
                    {title}
                  </h3>
                  <p className="sp-pr rv" style={revealStep(2)}>
                    {text.promise}
                  </p>
                  <ul>
                    {text.points.map((point, j) => (
                      <li key={j} className="rv" style={revealStep(3 + j * 0.5)}>
                        {point}
                      </li>
                    ))}
                  </ul>
                  {text.note && <p className="sp-note">{text.note}</p>}
                </article>
                <ServiceFrame visual={captionVisual(story.visual, text.captions)} screen={text.screen} PageVisual={PageVisual} index={i} titleId={`${story.anchor}-title`} />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

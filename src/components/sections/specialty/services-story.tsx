/**
 * The services section: its heading, then either the page's own stage (`PageKinds.Services`,
 * `specialty-layouts.md`) or the shared story.
 *
 * The services as one story (D209). On desktop the texts run down the start side beside a rail
 * with a stop per service, and the frames hold still in the middle of the screen on the end side:
 * each service's text comes into focus as it passes (the others dim) and its frame slides up over
 * the last one, which steps back. On phones each frame holds at the top while its text passes
 * under it. The holding is CSS `sticky`; SpecialtyMotion sets which service is current and fills
 * the rail. Without that (reduced motion, no script) each frame sits beside, or above, its text.
 * Each service's text carries its menu anchor, so the mega menu's links land on it.
 */
import type { CSSProperties, ReactNode } from "react";
import { LoopToggle } from "@/components/ui/loop-toggle";
import type { Specialty } from "@/content/specialties";
import type { FrameVisual, SpecialtyCopy, SpecialtyPage } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";
import { serviceNumeral } from "@/lib/numerals";
import { revealStep } from "@/lib/reveal";
import { SERVICES_ID, type PageKinds } from "./frame-parts";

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

/** The services section with its heading, around a stage or the story; `className` names which. */
export function ServicesSection({ title, lead, className, children }: { title: string; lead: string; className: string; children: ReactNode }) {
  return (
    <section id={SERVICES_ID} className={`sp-sec ${className}`} aria-labelledby="sp-sv-title">
      <div className="sp-box">
        <div className="sp-sv-head" data-reveal>
          <h2 id="sp-sv-title" className="sp-h2 rv">
            {title}
          </h2>
          <p className="sp-lead rv" style={revealStep(1)}>
            {lead}
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}

/**
 * A service's frame in the story: the champagne mat with the page's own picture (`PageVisual`). It
 * is a `data-loop` section of its own, with the pause button (D244) in the picture's top end corner;
 * the story pauses the frames that are out of sight. `index` is the service's place: the frame sits
 * just before its text in the phone order (texts take the odd places, frames the even ones).
 * `titleId` names the frame after its service, so its pause button says which frame it stops.
 * `screen` holds the words of a drawn picture.
 */
function ServiceFrame({
  visual,
  screen = {},
  index,
  titleId,
  PageVisual,
}: {
  visual: FrameVisual;
  screen?: Record<string, string>;
  index: number;
  titleId: string;
  PageVisual: PageKinds["Visual"];
}) {
  return (
    <div className="sp-frame" role="group" aria-labelledby={titleId} data-story-frame data-loop style={{ "--o": index * 2 } as CSSProperties}>
      {PageVisual && <PageVisual visual={visual} screen={screen} />}
      <LoopToggle className="sp-v-btn" describedBy={titleId} />
    </div>
  );
}

export function ServicesStory({ specialty, stories, arabicDigits, copy, locale, PageVisual }: ServicesStoryProps) {
  return (
    <ServicesSection title={copy.title} lead={copy.lead} className="sp-sv">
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
              </article>
              {story.visual && <ServiceFrame visual={story.visual} screen={text.screen} PageVisual={PageVisual} index={i} titleId={`${story.anchor}-title`} />}
            </div>
          );
        })}
      </div>
    </ServicesSection>
  );
}

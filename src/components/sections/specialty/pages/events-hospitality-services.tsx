"use client";

/**
 * Events & Hospitality's services stage, "the scene" (`specialty-layouts.md`, D311): one picture
 * fills the stage as if you stood in the hall, with the service's name card at the start and the
 * six scenes as thumbnails at the end. Choosing one opens its scene from the middle like a stage
 * curtain, then the camera moves in slowly. A real photo of that service, where NO TIME has one,
 * stands smaller in the corner as "Our work". Each scene carries its service's menu anchor, so the
 * mega menu's links land on the stage with that service on it; a service with a section of its own
 * under the stage (`sections`) carries the anchor there, and its Details button goes to it. The
 * template draws the section and its heading around it. Each scene shows its tiny blurred copy until it loads (and, on phones, under
 * the card, where the sharp picture melts into it, so the subject stays above the card); the real
 * photo's frame and label wait for the photo. It opens with a scene (`events-hospitality-opening.tsx`)
 * that ends on the celebrations; the first service's name is lit all along, and opens after it.
 */
import "./events-hospitality-opening.css";
import { useLocale } from "next-intl";
import Image from "next/image";
import { useState, type AnimationEvent } from "react";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { DetailsToggle } from "@/components/ui/details-toggle";
import { StageThumbs, useServiceStage, useSwipe } from "@/components/ui/service-stage";
import { SceneButton, useStageScene } from "@/components/ui/stage-scene";
import { Tag } from "@/components/ui/tag";
import type { Locale } from "@/lib/locale";
import type { StageProps } from "../frame-parts";
import { CELEBRATED, Opening } from "./events-hospitality-opening";

/** The scene fills the stage: nearly the screen's width on desktop, the column on phones. */
const SCENE_SIZES = "(min-width: 1024px) 94vw, 100vw";

/** The "Our work" photo: about a fifth of the stage on desktop, a third of the phone's. */
const WORK_SIZES = "(min-width: 1024px) 320px, 36vw";

export function EventsServices({ items, words, sections, request, labels }: StageProps) {
  const locale = useLocale() as Locale;
  const { current: chosen, previous, seen, select } = useServiceStage(items);
  const { state, finish, replay, stageProps } = useStageScene<HTMLDivElement>();
  const opening = state !== "done";
  /** The service the scene ends as: it is on the stage, under the scene, while the scene plays. */
  const celebrated = items.findIndex((item) => item.anchor === CELEBRATED);
  const current = opening ? celebrated : chosen;
  /** The service whose name is lit. */
  const lit = opening ? 0 : chosen;

  /** Puts a service on the stage; choosing one during the scene ends it and opens from the service under it. */
  const choose = (index: number) => {
    if (opening) select(celebrated, false);
    finish();
    select(index);
  };
  const swipe = useSwipe(items.length, current, choose);
  const [workShown, setWorkShown] = useState<ReadonlySet<string>>(() => new Set());

  /** The scene's end opens the first service from the celebrations it ends on. */
  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.hasAttribute("data-scene-end")) {
      select(celebrated, false);
      select(0);
    }
    stageProps.onAnimationEnd(event);
  };

  return (
    <div className="ev-fit">
      <div className="ev-stage" data-fit-box {...stageProps} onAnimationEnd={onAnimationEnd}>
        <div className="ev-pics" {...swipe}>
          {items.map((item, i) => (
            <div
              key={item.anchor}
              id={sections.includes(item.anchor) ? undefined : item.anchor}
              className="ev-scene"
              style={{ backgroundImage: item.scene && `url("${item.scene.blur}")` }}
              data-on={i === current || undefined}
              data-prev={i === previous || undefined}
              data-enter={(i === current && previous !== null) || undefined}
              aria-hidden={i !== current}
            >
              {item.scene && (seen.has(i) || i === current) && (
                <>
                  <div className="ev-shot">
                    <Image src={item.scene.src} alt={item.scene.alt} fill sizes={SCENE_SIZES} fetchPriority={i === current ? "high" : undefined} className="ev-pic" />
                  </div>
                  {item.work && (
                    <figure className="ev-work" data-shown={workShown.has(item.anchor) || undefined}>
                      <Image
                        src={item.work.src}
                        alt={item.work.alt}
                        fill
                        sizes={WORK_SIZES}
                        className="object-cover"
                        onLoad={() => setWorkShown((was) => new Set([...was, item.anchor]))}
                      />
                      <figcaption>
                        <Tag className="bg-ivory">{labels.ourWork}</Tag>
                      </figcaption>
                    </figure>
                  )}
                </>
              )}
            </div>
          ))}
          {opening && <Opening words={words} locale={locale} photo={items[celebrated].scene?.src} sizes={SCENE_SIZES} />}
          {items.map((item, i) => (
            <div key={item.anchor} role="tabpanel" id={`${item.anchor}-panel`} aria-labelledby={`${item.anchor}-tab`} hidden={i !== lit} inert={opening} className="ev-card">
              <h3>{item.title}</h3>
              <p>{item.promise}</p>
              {sections.includes(item.anchor) ? (
                <a href={`#${item.anchor}`} className={buttonClass("outline", "sm")}>
                  {labels.details}
                </a>
              ) : (
                <DetailsToggle label={labels.details}>
                  <ul>
                    {item.points.map((point, j) => (
                      <li key={j}>{point}</li>
                    ))}
                  </ul>
                </DetailsToggle>
              )}
            </div>
          ))}
          <div className="ev-actions">
            <ButtonLink href={request.href} size="sm" className="ev-request">
              {request.label}
            </ButtonLink>
            <SceneButton state={state} onReplay={replay} label={labels.replay} />
          </div>
        </div>
        <StageThumbs items={items} current={lit} onSelect={choose} label={labels.services} className="ev-thumbs" />
      </div>
    </div>
  );
}

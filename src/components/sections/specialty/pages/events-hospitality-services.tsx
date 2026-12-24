"use client";

/**
 * Events & Hospitality's services stage, "the scene" (`specialty-layouts.md`, D311): one picture
 * fills the stage as if you stood in the hall, with the service's name card at the start and the
 * six scenes as thumbnails at the end. Choosing one opens its scene from the middle like a stage
 * curtain, then the camera moves in slowly. A real photo of that service, where NO TIME has one,
 * stands smaller in the corner as "Our work". Each scene carries its service's menu anchor, so the
 * mega menu's links land on the stage with that service on it. The template draws the section and
 * its heading around it. Each scene shows its tiny blurred copy until it loads (and, on phones, under
 * the card, where the sharp picture melts into it, so the subject stays above the card); the real
 * photo's frame and label wait for the photo.
 */
import Image from "next/image";
import { useState } from "react";
import { DetailsToggle } from "@/components/ui/details-toggle";
import { StageThumbs, useServiceStage, useSwipe } from "@/components/ui/service-stage";
import { Tag } from "@/components/ui/tag";
import type { StageProps } from "../frame-parts";

/** The scene fills the stage: nearly the screen's width on desktop, the column on phones. */
const SCENE_SIZES = "(min-width: 1024px) 94vw, 100vw";

/** The "Our work" photo: about a fifth of the stage on desktop, a third of the phone's. */
const WORK_SIZES = "(min-width: 1024px) 320px, 36vw";

export function EventsServices({ items, labels }: StageProps) {
  const { current, previous, seen, select } = useServiceStage(items);
  const swipe = useSwipe(items.length, current, select);
  const [workShown, setWorkShown] = useState<ReadonlySet<string>>(() => new Set());

  return (
    // data-loop: the slow push-in pauses while the stage is off screen.
    <div className="ev-fit" data-loop>
      <div className="ev-stage" data-fit-box>
        <div className="ev-pics" {...swipe}>
          {items.map((item, i) => (
            <div
              key={item.anchor}
              id={item.anchor}
              className="ev-scene"
              style={{ backgroundImage: item.scene && `url("${item.scene.blur}")` }}
              data-on={i === current || undefined}
              data-prev={i === previous || undefined}
              data-enter={(i === current && previous !== null) || undefined}
              aria-hidden={i !== current}
            >
              {item.scene && seen.has(i) && (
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
          {items.map((item, i) => (
            <div key={item.anchor} role="tabpanel" id={`${item.anchor}-panel`} aria-labelledby={`${item.anchor}-tab`} hidden={i !== current} className="ev-card">
              <h3>{item.title}</h3>
              <p>{item.promise}</p>
              <DetailsToggle label={labels.details}>
                <ul>
                  {item.points.map((point, j) => (
                    <li key={j}>{point}</li>
                  ))}
                </ul>
              </DetailsToggle>
            </div>
          ))}
        </div>
        <StageThumbs items={items} current={current} onSelect={select} label={labels.services} className="ev-thumbs" />
      </div>
    </div>
  );
}

"use client";

/**
 * Print & Gifts' services stage, "the table" (`specialty-layouts.md`): six pieces stand along a
 * table in front of a workshop, one per service, each with its name (they are the tabs). The chosen
 * one comes forward, large, with its group, and the workshop behind it changes. The opening scene
 * (`production-print-gifts-opening.tsx`) follows one gift from the choice to the hands that open it,
 * on this same table, and leaves the corporate gifts service on it. Each workshop carries its
 * service's menu anchor, so the mega menu's links land here with that service on the table.
 */
import "./production-print-gifts-stage.css";
import "./production-print-gifts-scene.css";
import "./production-print-gifts-scene-play.css";
import Image from "next/image";
import { useEffect, type AnimationEvent } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { DetailsToggle } from "@/components/ui/details-toggle";
import { StageThumbs, useServiceStage, useSwipe } from "@/components/ui/service-stage";
import { SceneButton, useStageScene } from "@/components/ui/stage-scene";
import { Tag } from "@/components/ui/tag";
import type { StageItem } from "@/content/specialty-pages";
import { nth, type StageProps } from "../frame-parts";
import { Opening } from "./production-print-gifts-opening";
import { Pieces, ROW } from "./production-print-gifts-pieces";

/** The workshop's photo: the picture's width on desktop; below, the photo a phone's crop is cut from. */
const PHOTO_SIZES = "(min-width: 1024px) 80vw, 170vw";

/** Which part of each photo stays in sight above the table (`object-position`). */
const FOCUS: Record<string, string> = {
  printing: "52% 52%",
  fabrication: "46% 40%",
  packaging: "50% 45%",
  gifts: "45% 14%",
  "print-ordering": "70% 45%",
  merchandise: "50% 30%",
};

export function TableServices({ items, words, request, labels }: StageProps) {
  const { current, previous, seen, select } = useServiceStage(items);
  const { state, finish, replay, stageProps } = useStageScene<HTMLDivElement>();

  // The scene is about one gift: the corporate gifts service waits under it. The first service's name is lit
  // all along, and it opens when the scene ends.
  const gifts = items.findIndex(({ anchor }) => anchor === "gifts");
  useEffect(() => {
    if (state !== "done") select(gifts, false);
  }, [state, gifts, select]);

  /** The service named in the tabs and beside the picture. */
  const lit = state === "done" ? current : 0;

  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.hasAttribute("data-scene-end")) select(0);
    stageProps.onAnimationEnd(event);
  };

  /** Reaching the services with the keyboard ends the scene that covers them, on the first one. */
  const endScene = () => {
    if (state === "done") return;
    finish();
    select(0, false);
  };

  /** Shows a service; choosing one during the scene ends it. */
  const choose = (index: number) => {
    finish();
    select(index);
  };
  const swipe = useSwipe(items.length, current, choose);

  // The tabs show the small pieces in place of the workshops' photos.
  const row = items.map((item): StageItem => ({ ...item, scene: item.scene && { ...item.scene, src: ROW[item.anchor]?.src ?? item.scene.src } }));

  return (
    <div className="stg-fit">
      <div className="pg" data-fit-box {...stageProps} onAnimationEnd={onAnimationEnd}>
        <div className="pg-ctl">
          <SceneButton state={state} onReplay={replay} label={labels.replay} />
          <ButtonLink href={request.href} className="pg-request">
            {request.label}
          </ButtonLink>
        </div>

        <div className="pg-pic" {...swipe}>
          {items.map(({ anchor, scene, work }, i) => (
            <div
              key={anchor}
              id={anchor}
              className="pg-service"
              data-on={i === current || undefined}
              data-prev={i === previous || undefined}
              aria-hidden={i !== current}
              style={nth(i)}
            >
              {scene && (
                <div className="pg-photo" style={{ backgroundImage: `url("${scene.blur}")` }}>
                  {seen.has(i) && <Image src={scene.src} alt={scene.alt} fill sizes={PHOTO_SIZES} className="object-cover" style={{ objectPosition: FOCUS[anchor] }} />}
                </div>
              )}
              {i === current && (
                <Pieces anchor={anchor} ours={work && anchor !== "fabrication" && labels.ourWork}>
                  {anchor === "print-ordering" && <p className="pg-approved">{words.approved}</p>}
                  {/* The real stand is a photo, so it has its own frame, with the label on it. */}
                  {anchor === "fabrication" && work && (
                    <figure className="pg-framed">
                      <Image src={work.src} alt={work.alt} width={497} height={373} sizes="240px" />
                      <Tag className="pg-ours">{labels.ourWork}</Tag>
                    </figure>
                  )}
                  {work && anchor !== "fabrication" && <span className="sr-only">{work.alt}</span>}
                </Pieces>
              )}
            </div>
          ))}
          <div className="pg-table" aria-hidden="true" />
          <div className="pg-row" onFocus={endScene}>
            <StageThumbs items={row} current={lit} onSelect={choose} label={labels.services} />
          </div>
          {state !== "done" && <Opening alt={words.alt} blurs={[items.at(-1)?.scene?.blur, items[gifts]?.scene?.blur]} focus={FOCUS.gifts} />}
        </div>

        <div className="pg-side" onFocus={endScene}>
          {items.map((item, i) => {
            const points = item.points.map((point) => <li key={point}>{point}</li>);
            return (
              <div key={item.anchor} role="tabpanel" id={`${item.anchor}-panel`} aria-labelledby={`${item.anchor}-tab`} hidden={i !== lit} className="pg-panel">
                <h3>{item.title}</h3>
                <p>{item.promise}</p>
                {/* The points show beside a tall picture; where there is less room, behind Details. */}
                <ul className="pg-points">{points}</ul>
                <DetailsToggle label={labels.details}>
                  <ul>{points}</ul>
                </DetailsToggle>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

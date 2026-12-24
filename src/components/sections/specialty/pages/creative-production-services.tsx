"use client";

/**
 * Visual Production's services stage, "the edit" (`specialty-layouts.md`): a big player over an
 * editing timeline of six clips, one per service. The clips are the tabs; the playhead stands on the
 * chosen one and the player cuts to it (dragging the playhead along the ruler does the same). The
 * video service also plays NO TIME's own reels as "Our work". The opening scene
 * (`creative-production-opening.tsx`) films three moments and cuts them into a reel on this same
 * player and timeline, then leaves the video service on them. Each picture carries its service's menu
 * anchor, so the mega menu's links land here with that service in the player.
 */
import "./creative-production-stage.css";
import "./creative-production-scene.css";
import "./creative-production-scene-play.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useEffect, type CSSProperties, type PointerEvent } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { DetailsToggle } from "@/components/ui/details-toggle";
import { InViewVideo } from "@/components/ui/in-view-video";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { StageThumbs, useServiceStage, useSwipe } from "@/components/ui/service-stage";
import { SceneButton, useStageScene } from "@/components/ui/stage-scene";
import { Tag } from "@/components/ui/tag";
import { OUR_REELS } from "@/content/specialty-pages/creative-production";
import { localeDir, type Locale } from "@/lib/locale";
import type { StageProps } from "../frame-parts";
import { focus, Opening, WEDDING } from "./creative-production-opening";

/** The player's picture: three quarters of the stage on desktop; below, the photo a phone's crop is cut from. */
const PLAYER_SIZES = "(min-width: 1024px) 80vw, 170vw";

/** Where each picture's subject is (its x and y, 0 to 1), kept in sight whatever the player's shape. */
const FOCUS: Record<string, CSSProperties> = {
  photography: focus(0.54, 0.43),
  video: WEDDING,
  motion: focus(0.42, 0.4),
  "ai-content": focus(0.5, 0.42),
  "set-design": focus(0.5, 0.5),
  rental: focus(0.52, 0.52),
};

/** The clips' lengths on the timeline (the lead service, video, is the longest; photography has the longest word). */
const LENGTHS: Record<string, number> = { photography: 1.15, video: 1.25 };

/** Where each clip starts along the timeline, 0 to 1. */
function clipStarts(lengths: number[]) {
  const total = lengths.reduce((sum, length) => sum + length, 0);
  return lengths.map((_, i) => lengths.slice(0, i).reduce((sum, length) => sum + length, 0) / total);
}

export function EditServices({ items, words, request, labels }: StageProps) {
  const rtl = localeDir(useLocale() as Locale) === "rtl";
  const { current, previous, seen, select } = useServiceStage(items);
  const { state, finish, replay, stageProps } = useStageScene<HTMLDivElement>();
  const lengths = items.map(({ anchor }) => LENGTHS[anchor] ?? 1);
  const starts = clipStarts(lengths);

  // The scene films a wedding: the video service waits under it, and is what it leaves on the stage.
  const video = items.findIndex(({ anchor }) => anchor === "video");
  useEffect(() => {
    if (state === "play") select(video, false);
  }, [state, video, select]);

  // Reaching the services with the keyboard ends the scene that covers them.
  const endScene = state === "done" ? undefined : finish;

  /** Shows a service; choosing one during the scene ends it. */
  const choose = (index: number) => {
    finish();
    select(index);
  };
  const swipe = useSwipe(items.length, current, choose);

  /** Puts the clip under the pointer in the player, while the ruler is pressed or dragged. */
  const scrub = (event: PointerEvent<HTMLElement>) => {
    if (!event.buttons) return;
    const ruler = event.currentTarget.getBoundingClientRect();
    const at = (rtl ? ruler.right - event.clientX : event.clientX - ruler.left) / ruler.width;
    const index = Math.max(
      starts.findLastIndex((start) => start <= at),
      0,
    );
    if (index !== current || state !== "done") choose(index);
  };

  return (
    <div className="stg-fit">
      <div className="ve" data-fit-box {...stageProps}>
        <div className="ve-ctl">
          <SceneButton state={state} onReplay={replay} label={labels.replay} />
          <ButtonLink href={request.href} className="ve-request">
            {request.label}
          </ButtonLink>
        </div>

        <div className="ve-player" {...swipe}>
          {items.map(({ anchor, scene, work }, i) => (
            <div
              key={anchor}
              id={anchor}
              className="ve-service"
              data-on={i === current || undefined}
              data-prev={i === previous || undefined}
              data-enter={(i === current && previous !== null) || undefined}
              aria-hidden={i !== current}
            >
              {scene && (
                <div className="ve-photo" style={{ ...FOCUS[anchor], backgroundImage: `url("${scene.blur}")` }}>
                  {seen.has(i) && <Image src={scene.src} alt={scene.alt} fill sizes={PLAYER_SIZES} className="ve-pic" />}
                </div>
              )}
              {work && i === current && state === "done" && <OurReels label={labels.ourWork} alt={work.alt} />}
            </div>
          ))}
        </div>

        <div className="ve-side" onFocus={endScene}>
          {items.map((item, i) => {
            const points = item.points.map((point) => <li key={point}>{point}</li>);
            return (
              <div key={item.anchor} role="tabpanel" id={`${item.anchor}-panel`} aria-labelledby={`${item.anchor}-tab`} hidden={i !== current} className="ve-panel">
                <h3>{item.title}</h3>
                <p>{item.promise}</p>
                {/* The points show beside the player; where the player takes the full width, behind Details. */}
                <ul className="ve-points">{points}</ul>
                <DetailsToggle label={labels.details}>
                  <ul>{points}</ul>
                </DetailsToggle>
              </div>
            );
          })}
        </div>

        <div className="ve-time" style={{ "--clips": lengths.map((length) => `${length}fr`).join(" ") } as CSSProperties} onFocus={endScene}>
          <div
            className="ve-ruler"
            aria-hidden="true"
            onPointerDown={(event) => {
              event.currentTarget.setPointerCapture(event.pointerId);
              scrub(event);
            }}
            onPointerMove={scrub}
          />
          <StageThumbs items={items} current={current} onSelect={choose} label={labels.services} className="ve-clips" />
          <div className="ve-head" style={{ "--at": starts[current] } as CSSProperties} aria-hidden="true">
            <i />
          </div>
        </div>

        {state !== "done" && items[video]?.scene && <Opening alt={words.alt} blur={items[video].scene.blur} />}
      </div>
    </div>
  );
}

/** NO TIME's own reels over the video service's picture (one on phones), with one button to pause them. */
function OurReels({ label, alt }: { label: string; alt: string }) {
  return (
    <figure className="ve-work" data-loop="">
      {OUR_REELS.map(({ video, poster }) => (
        <div key={video}>
          <InViewVideo src={video} poster={poster} followLoop />
        </div>
      ))}
      <figcaption>
        <Tag className="bg-champagne">{label}</Tag>
        <span className="sr-only">{alt}</span>
      </figcaption>
      <LoopToggle className="ve-work-btn" />
    </figure>
  );
}

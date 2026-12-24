"use client";

/**
 * PR & Influencers' services stage, "the stories" (`specialty-layouts.md`): one large story in front,
 * its neighbours behind it in depth, and the services' names on progress bars above. Choosing a service
 * (its bar, a neighbour or a swipe) turns the stories like a carousel; nothing moves on by itself. It
 * opens with a scene (`pr-influencers-opening.tsx`) that ends as the campaign planning story. Each
 * story carries its menu anchor, so the mega menu's links land here with that service in front.
 */
import "./pr-influencers-stage.css";
import "./pr-influencers-opening.css";
import { useLocale } from "next-intl";
import { useEffect, useRef, type AnimationEvent } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { DetailsToggle } from "@/components/ui/details-toggle";
import { StageThumbs, useServiceStage, useSwipe } from "@/components/ui/service-stage";
import { SceneButton, useStageScene } from "@/components/ui/stage-scene";
import { localeDir, type Locale } from "@/lib/locale";
import type { StageProps } from "../frame-parts";
import { Opening, UNVEILED } from "./pr-influencers-opening";
import { focusOf, StoryPhoto } from "./pr-influencers-pictures";

/** The front story's photo: its box, or the wider photo behind an upright crop. */
const STORY_SIZES = "(min-width: 1024px) 65vw, (min-width: 640px) 1180px, 680px";

/** How far story `index` is from the one in front, the short way round the ring: 0 in front, 1 next, −1 before it. */
function placeOf(index: number, current: number, count: number) {
  const ahead = (index - current + count) % count;
  return ahead > count / 2 ? ahead - count : ahead;
}

/**
 * Marks the row of names with the sides it still scrolls to (`data-more-left`, `data-more-right`), so the
 * CSS fades a name that runs past that edge. Returns the ref for the row's parent.
 */
function useScrollEdges() {
  const parent = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = parent.current?.querySelector<HTMLElement>("[role=tablist]");
    if (!row) return;
    const mark = () => {
      const room = row.scrollWidth - row.clientWidth;
      // In Arabic the row starts at its right end, and scrollLeft counts down from 0.
      const left = getComputedStyle(row).direction === "rtl" ? room + row.scrollLeft : row.scrollLeft;
      row.toggleAttribute("data-more-left", left > 1);
      row.toggleAttribute("data-more-right", room - left > 1);
    };
    // Observing starts with a call, which marks the first position.
    const size = new ResizeObserver(mark);
    size.observe(row);
    row.addEventListener("scroll", mark, { passive: true });
    return () => {
      size.disconnect();
      row.removeEventListener("scroll", mark);
    };
  }, []);
  return parent;
}

export function StoriesServices({ items, words, request, labels }: StageProps) {
  const rtl = localeDir(useLocale() as Locale) === "rtl";
  // Every story is in sight, so the bars need no thumbnail pictures of their own.
  const names = items.map((item) => ({ ...item, scene: undefined }));
  const { current, select } = useServiceStage(items);
  const { state, finish, replay, stageProps } = useStageScene<HTMLDivElement>();
  const namesRow = useScrollEdges();
  const scene = state !== "done";

  /** Brings a story to the front; choosing one during the scene ends it. */
  const choose = (index: number) => {
    finish();
    select(index);
  };
  const swipe = useSwipe(items.length, current, choose);
  /** Follows the scene: the service whose picture it shows is the current one, up to the story it ends as. */
  const follow = (anchor: string) =>
    select(
      items.findIndex((item) => item.anchor === anchor),
      false,
    );

  /** The scene's end chooses the story it ends as itself: a slow frame may have missed the turns before it. */
  const onAnimationEnd = (event: AnimationEvent<HTMLDivElement>) => {
    if (event.target instanceof Element && event.target.hasAttribute("data-scene-end")) follow(UNVEILED);
    stageProps.onAnimationEnd(event);
  };

  return (
    <div className="stg-fit">
      <div className="pst" data-fit-box {...stageProps} onAnimationEnd={onAnimationEnd}>
        <div ref={namesRow} className="pst-top">
          <StageThumbs items={names} current={current} onSelect={choose} label={labels.services} className="pst-bars" />
          <ButtonLink href={request.href} size="sm" className="pst-request">
            {request.label}
          </ButtonLink>
        </div>
        <SceneButton state={state} onReplay={replay} label={labels.replay} className="pst-btn" />

        <div className="pst-deck" inert={scene} {...swipe}>
          {items.map((item, i) => (
            <div key={item.anchor} id={item.anchor} className="pst-slot" aria-hidden={i !== current}>
              {/* The bars above are the real buttons; pressing a neighbour is a shortcut for the pointer. */}
              <div className="pst-story" data-place={placeOf(i, current, items.length)} onClick={() => i !== current && choose(i)}>
                <div className="pst-photo" style={focusOf(item.anchor)}>
                  <StoryPhoto item={item} sizes={STORY_SIZES} reportTitle={words.report} rtl={rtl} described={i === current} />
                </div>
              </div>
            </div>
          ))}
          {items.map((item, i) => (
            <div key={item.anchor} role="tabpanel" id={`${item.anchor}-panel`} aria-labelledby={`${item.anchor}-tab`} hidden={i !== current} className="pst-panel">
              <h3>{item.title}</h3>
              <p>{item.promise}</p>
              <DetailsToggle label={labels.details}>
                <ul>
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </DetailsToggle>
            </div>
          ))}
        </div>

        {scene && <Opening items={items} words={words} rtl={rtl} onShow={follow} />}
      </div>
    </div>
  );
}

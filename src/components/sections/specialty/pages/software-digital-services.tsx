"use client";

/**
 * Websites & Apps' services stage, "the browser" (`specialty-layouts.md`): one big window whose tabs
 * are the six services, with a phone standing in front of it; the tab changes what both show. The
 * screens are drawn on the server (`visuals`). It opens with a scene on those same screens
 * (`useStageScene`): a design is changed and approved, becomes the site, the app and the dashboard,
 * and one order shows on all three; then the window is left on the websites service. A service
 * with a section of its own under the stage (`sections`) carries its menu anchor there, and its Details
 * button goes to it; until it has one, its box here carries the anchor and opens its points.
 */
import "./software-digital-stage.css";
import "./software-digital-devices.css";
import "./software-digital-site.css";
import "./software-digital-screens.css";
import "./software-digital-scene.css";
import "./software-digital-order.css";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { DetailsToggle } from "@/components/ui/details-toggle";
import { StageThumbs, useServiceStage, useSwipe } from "@/components/ui/service-stage";
import { SceneButton, useStageScene } from "@/components/ui/stage-scene";
import type { StageProps } from "../frame-parts";

export function BrowserServices({ items, visuals, words, sections, request, labels }: StageProps) {
  const { current, previous, seen, select } = useServiceStage(items);
  const { state, finish, replay, stageProps } = useStageScene<HTMLDivElement>();

  /** Shows a service; choosing one during the scene ends it. */
  const choose = (index: number) => {
    finish();
    select(index);
  };
  /** Plays the scene again, on the websites service it belongs to. */
  const playAgain = () => {
    select(0, false);
    replay();
  };
  const swipe = useSwipe(items.length, current, choose);
  // During the scene the whole stage is one picture, told by the scene's own description.
  const scene = state === "done" ? {} : { role: "img", "aria-label": words.alt };

  return (
    <div className="stg-fit">
      <div className="swb" data-fit-box {...stageProps}>
        <div className="swb-bar">
          <StageThumbs items={items} current={current} onSelect={choose} label={labels.services} className="swb-tabs" />
        </div>
        <SceneButton state={state} onReplay={playAgain} label={labels.replay} className="swb-btn" />
        <div className="swb-view" {...swipe} {...scene}>
          {items.map(({ anchor }, i) => (
            <div
              key={anchor}
              id={sections.includes(anchor) ? undefined : anchor}
              className="swb-service"
              data-on={i === current || undefined}
              data-prev={i === previous || undefined}
              data-enter={(i === current && previous !== null) || undefined}
              aria-hidden={i !== current}
            >
              {/* Only the scene's own pictures load before it, so it does not wait for the next service's. */}
              {(i === 0 || (seen.has(i) && state === "done")) && visuals[anchor]}
            </div>
          ))}
        </div>
        <div className="swb-foot">
          {items.map((item, i) => (
            <div key={item.anchor} role="tabpanel" id={`${item.anchor}-panel`} aria-labelledby={`${item.anchor}-tab`} hidden={i !== current} className="swb-panel">
              <div>
                <h3>{item.title}</h3>
                <p>{item.promise}</p>
              </div>
              {sections.includes(item.anchor) ? (
                <a href={`#${item.anchor}`} className={buttonClass("outline", "sm", "swb-details")}>
                  {labels.details}
                </a>
              ) : (
                <DetailsToggle label={labels.details}>
                  <ul>
                    {item.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </DetailsToggle>
              )}
            </div>
          ))}
          <ButtonLink href={request.href} className="swb-request">
            {request.label}
          </ButtonLink>
        </div>
      </div>
    </div>
  );
}

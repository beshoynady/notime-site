"use client";

/**
 * Marketing & Social Media's services stage, "the wall" (`specialty-layouts.md`): all five services
 * at once, as five tiles of different sizes, each a photo with its name and line on their own ground.
 * Choosing one grows its picture in place until it fills the wall, with the service's points and the
 * way back beside it. At rest the tiles move quietly, one at a time, until paused. The opening scene
 * (`marketing-brand-opening.tsx`) puts the wall together. Each service's menu anchor is on its own
 * section under the wall, and its Details button goes there.
 */
import "./marketing-brand.css";
import "./marketing-brand-opening.css";
import Image from "next/image";
import { useLocale } from "next-intl";
import { useRef, type KeyboardEvent } from "react";
import { ButtonLink, buttonClass } from "@/components/ui/button-link";
import { ArrowIcon } from "@/components/ui/icons";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { useSwipe } from "@/components/ui/service-stage";
import { SceneButton, useStageScene } from "@/components/ui/stage-scene";
import { Tag } from "@/components/ui/tag";
import type { StageItem } from "@/content/specialty-pages";
import { localeDir, type Locale } from "@/lib/locale";
import { nth, type StageProps } from "../frame-parts";
import { Opening } from "./marketing-brand-opening";
import { WallPhoto } from "./marketing-brand-pictures";
import { panelId, useOpenService, useSceneMeasures } from "./marketing-brand-wall";

/** A large picture: the stage's width on desktop, the photo behind a phone's crop below. */
const BIG_SIZES = "(min-width: 1024px) 94vw, 640px";
/** A tile's picture: the photo it is cropped from is about half the stage wide. */
const TILE_SIZES = "(min-width: 1024px) 56vw, 340px";
/** The "Our work" picture on an open service. */
const WORK_SIZES = "160px";

export function MarketingServices({ items, words, request, labels }: StageProps) {
  const rtl = localeDir(useLocale() as Locale) === "rtl";
  const { state, finish, replay, stageProps } = useStageScene<HTMLDivElement>();
  const wall = stageProps.ref;
  const { open, show, close } = useOpenService(wall, items, finish);
  const scene = state !== "done";
  useSceneMeasures(wall, scene);
  const swipe = useSwipe(items.length, open ?? 0, (index) => show(index, { grow: false, focus: true }));
  const tiles = useRef<(HTMLButtonElement | null)[]>([]);

  /** The arrow keys walk the tiles in the reading direction. */
  const onKeyDown = (event: KeyboardEvent, from: number) => {
    const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (!step) return;
    event.preventDefault();
    tiles.current[(from + step + items.length) % items.length]?.focus();
  };

  return (
    <div className="stg-fit mw-fit">
      <div className="mw-wall" data-open={open !== null || undefined} data-fit-box {...stageProps}>
        <ul className="mw-tiles" aria-label={labels.services} inert={open !== null}>
          {items.map((item, i) => (
            <li key={item.anchor} className={`mw-tile mw-${item.anchor}`} data-tile={item.anchor} style={nth(i)}>
              <button
                ref={(button) => {
                  tiles.current[i] = button;
                }}
                type="button"
                aria-expanded={i === open}
                aria-controls={panelId(item.anchor)}
                onClick={() => show(i, { grow: true, focus: true })}
                onKeyDown={(event) => onKeyDown(event, i)}
                // A visitor who reaches a tile by keyboard mid-scene gets the finished wall.
                onFocus={() => scene && finish()}
              >
                <span className="mw-pic">
                  <WallPhoto item={item} sizes={TILE_SIZES} rtl={rtl} />
                </span>
                <span className="mw-name">
                  <b aria-hidden="true">{item.short}</b>
                  <span className="sr-only">{item.title}</span> <span>{item.promise}</span>
                  <i className="mw-more" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      <path d="M12 6v12M6 12h12" />
                    </svg>
                  </i>
                </span>
              </button>
            </li>
          ))}
        </ul>

        {scene && <Opening items={items} words={words} sizes={BIG_SIZES} rtl={rtl} />}
        <div className="mw-act" inert={open !== null}>
          <ButtonLink href={request.href} size="md">
            {request.label}
          </ButtonLink>
        </div>
        <div className="mw-ctl" inert={open !== null}>
          {!scene && <LoopToggle className="relative" />}
          <SceneButton state={state} onReplay={replay} label={labels.replay} />
        </div>

        {items.map((item, i) => (
          <OpenService key={item.anchor} item={item} on={i === open} rtl={rtl} onClose={close} back={words.back} request={request} labels={labels} swipe={swipe} />
        ))}
      </div>
    </div>
  );
}

/** A service open over the whole wall: its picture, large and whole, beside its name, line and points. */
function OpenService({
  item,
  on,
  rtl,
  onClose,
  back,
  request,
  labels,
  swipe,
}: {
  item: StageItem;
  on: boolean;
  rtl: boolean;
  onClose: () => void;
  back: string;
  request: StageProps["request"];
  labels: StageProps["labels"];
  swipe: ReturnType<typeof useSwipe>;
}) {
  const id = panelId(item.anchor);
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      className={`mw-open mw-${item.anchor}`}
      data-on={on || undefined}
      aria-labelledby={titleId}
      onKeyDown={(event) => event.key === "Escape" && onClose()}
      {...swipe}
    >
      <div className="mw-pic">
        {on && <WallPhoto item={item} sizes={BIG_SIZES} rtl={rtl} described />}
        {on && item.work && (
          <figure className="mw-work">
            <Image src={item.work.src} alt={item.work.alt} width={820} height={1025} sizes={WORK_SIZES} />
            <figcaption>
              <Tag className="bg-ivory">{labels.ourWork}</Tag>
            </figcaption>
          </figure>
        )}
      </div>
      <div className="mw-card">
        <h3 id={titleId}>{item.title}</h3>
        <p>{item.promise}</p>
        <ul>
          {item.points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
        <div className="mw-card-act">
          <button type="button" data-back className={buttonClass("outline", "sm")} onClick={onClose}>
            <ArrowIcon size={18} className="mw-back" />
            {back}
          </button>
          <a href={`#${item.anchor}`} className={buttonClass("outline", "sm")}>
            {labels.details}
          </a>
          <ButtonLink href={request.href} size="sm" className="mw-card-ask">
            {request.label}
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

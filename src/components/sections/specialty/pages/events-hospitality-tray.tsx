"use client";

/**
 * The hospitality tray (events-hospitality-hospitality.tsx): six round plates on a brass tray that
 * turns a sixth of a circle each step, so the next plate comes to the front. The plates turn back by
 * as much, so their photos stay upright. A dot for each dish brings it to the front by hand. Under
 * reduced motion the first dish stays.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { useSceneSteps } from "@/components/ui/scene-steps";

interface Dish {
  name: string;
  text: string;
  photo: string;
  /** Which part of the photo stays in the round plate, as a CSS position. */
  focus: string;
}

/** The brass rings and the diamonds between them. */
function Engraving() {
  return (
    <svg viewBox="0 0 1000 1000" fill="none" stroke="#a87a32" strokeWidth={2}>
      <circle cx={500} cy={500} r={488} stroke="#8a6326" strokeWidth={4} />
      <circle cx={500} cy={500} r={466} />
      <circle cx={500} cy={500} r={418} />
      {Array.from({ length: 36 }, (_, i) => (
        <path key={i} d="M500 42l13 17-13 17-13-17z" transform={`rotate(${i * 10} 500 500)`} fill="#a87a32" stroke="none" />
      ))}
    </svg>
  );
}

export function TurningTray({ dishes, alt }: { dishes: Dish[]; alt: string }) {
  const { scene, step, choose, opening } = useSceneSteps<HTMLDivElement>(dishes.length, { still: 0 });
  /** Whether a plate is the front one or beside it; the far ones wait out of sight. */
  const isNear = (i: number) => [0, 1, dishes.length - 1].includes((i - step + dishes.length) % dishes.length);
  return (
    <div className="hs-scene" data-opening={opening}>
      <div ref={scene} className="hs-picture" role="img" aria-label={alt}>
        <div className="hs-tray" style={{ "--step": step } as CSSProperties}>
          <Engraving />
          {dishes.map(({ photo, focus }, i) => (
            <div key={photo} className="hs-place" style={{ "--i": i } as CSSProperties}>
              <div className="hs-plate" data-on={i === step || undefined} data-far={!isNear(i) || undefined}>
                <Image src={photo} alt="" fill sizes="(min-width: 1200px) 30vw, 50vw" className="object-cover" style={{ objectPosition: focus }} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="hs-names">
        <div className="hs-dishes" aria-hidden="true">
          {dishes.map(({ name, text }, i) => (
            <p key={name} data-on={i === step || undefined}>
              <strong>{name}</strong>
              {text}
            </p>
          ))}
        </div>
        {dishes.map(({ name, text }, i) => (
          <button key={name} type="button" aria-pressed={i === step} aria-label={`${name}: ${text}`} onClick={() => choose(i)}>
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}

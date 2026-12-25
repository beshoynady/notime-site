"use client";

/**
 * The bands of the conference's day (events-hospitality-conferences.tsx). One is open at a time: it
 * shows its whole photo and what happens then, the others only their hour. They open in turn, 5
 * seconds each (`useSceneSteps`), and each band is a button that opens it.
 */
import Image from "next/image";
import { STEP_MS, useSceneSteps } from "@/components/ui/scene-steps";

interface DayBand {
  hour: string;
  /** "am", "noon", "pm", as the language writes it. */
  part: string;
  name: string;
  text: string;
  photo: string;
  alt: string;
  /** Which part of the photo stays in view, as a CSS position. */
  focus: string;
}

export function DayBands({ bands, label }: { bands: DayBand[]; label: string }) {
  const { scene, step, choose, opening } = useSceneSteps<HTMLDivElement>(bands.length, { firstMs: STEP_MS });
  return (
    <div ref={scene} className="cf-day" data-opening={opening} role="group" aria-label={label}>
      {bands.map(({ hour, part, name, text, photo, alt, focus }, i) => (
        <div key={hour} className="cf-band" data-on={i === step || undefined}>
          <div className="cf-photo">
            <Image src={photo} alt={alt} fill sizes="(min-width: 768px) 75vw, 130vw" className="object-cover" style={{ objectPosition: focus }} />
          </div>
          <button type="button" aria-pressed={i === step} onClick={() => choose(i)}>
            <span>
              <b>
                <bdi className="lat">{hour}</bdi> <small>{part}</small>
              </b>
              {name}
            </span>
          </button>
          <p>{text}</p>
        </div>
      ))}
    </div>
  );
}

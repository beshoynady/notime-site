/**
 * Exhibitions, in a section of its own: the hall's map seen from above. Our stand is in the middle
 * and goes from its floor plan to its 3D design to the finished stand; the words sit in the plots
 * beside it, and the visitors, as dots in the aisles, walk towards it with every step.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { SceneSteps } from "@/components/ui/scene-steps";
import { STAND_PHOTO } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-exhibitions.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { StandModel, StandPlan } from "./events-hospitality-stand";

/** Each visitor's colour, and their place on the 1366×607 map at each step, from its left and top. */
const VISITORS: [color: string, ...places: [number, number][]][] = [
  ["#22335f", [330, 585], [322, 470], [328, 440]],
  ["#b4532a", [352, 30], [336, 120], [330, 170]],
  ["#2f6b3f", [1030, 560], [1030, 470], [1036, 430]],
  ["#22335f", [1024, 60], [1032, 130], [1034, 190]],
  ["#7a3b69", [150, 305], [326, 300], [332, 320]],
  ["#b4532a", [1180, 305], [1034, 310], [1030, 320]],
  ["#2f6b3f", [700, 570], [560, 556], [450, 556]],
  ["#7a3b69", [620, 14], [520, 28], [900, 552]],
];

/** A visitor's places as the CSS reads them, in shares of the map from its left edge in Arabic. */
const walk = (places: [number, number][]) =>
  Object.fromEntries(
    places.flatMap(([x, y], i) => [
      [`--x${i}`, `${(((1366 - x - 15) / 1366) * 100).toFixed(2)}%`],
      [`--y${i}`, `${((y / 607) * 100).toFixed(2)}%`],
    ]),
  );

export function ExhibitionsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="exhibitions" className="ex">
      <div className="svc-board ex-map">
        <ServiceIntro anchor="exhibitions" detail={detail} className="ex-plot" />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} className="ex-stand">
          <div className="ex-view">
            <StandPlan words={words} />
          </div>
          <div className="ex-view">
            <StandModel logo={words.logo} />
          </div>
          <div className="ex-view">
            <Image src={STAND_PHOTO} alt="" fill sizes="(min-width: 1200px) 50vw, 100vw" className="object-cover" />
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="ex-plot svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="ex-plot svc-half" />
        <div className="svc-text ex-plot ex-quote">
          <h3>{words.quote}</h3>
          <p>{words.quoteText}</p>
          <RequestButton label={detail.request ?? labels.request} href={requestHref} />
        </div>
        {VISITORS.map(([color, ...places], i) => (
          <i key={i} className="ex-visitor" style={{ background: color, ...walk(places) } as CSSProperties} />
        ))}
      </div>
    </ServiceSection>
  );
}

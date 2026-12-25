/**
 * Celebrations, in a section of its own: a mood board round the words. Choosing a mood by its fabric
 * changes the four photos, one after another, and the board's ground. Every photo is NO TIME's own.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { SceneSteps } from "@/components/ui/scene-steps";
import { MOODS } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-celebrations.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";

/** A mood's three colours, as a piece of fabric. */
function Fabric({ colors }: { colors: string[] }) {
  return (
    <span className="cb-fabric">
      {colors.map((color) => (
        <i key={color} style={{ background: color }} />
      ))}
    </span>
  );
}

export function CelebrationsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const grounds = Object.fromEntries(MOODS.map(({ ground }, i) => [`--mood${i}`, ground])) as CSSProperties;
  return (
    <ServiceSection anchor="celebrations" className="cb">
      <div className="svc-board cb-board" style={grounds}>
        <ServiceIntro anchor="celebrations" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          icons={MOODS.map(({ fabric }, i) => (
            <Fabric key={i} colors={fabric} />
          ))}
          alt={detail.alt}
          className="cb-moods"
        >
          {MOODS[0].photos.map((_, place) => (
            <div key={place} className="cb-photo">
              {MOODS.map(({ photos }) => (
                <Image key={photos[place]} src={photos[place]} alt="" fill sizes="(min-width: 1200px) 28vw, 60vw" className="object-cover" />
              ))}
            </div>
          ))}
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-bare svc-half cb-gets" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-bare svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
        <small className="cb-ours">{detail.words.ours}</small>
      </div>
    </ServiceSection>
  );
}

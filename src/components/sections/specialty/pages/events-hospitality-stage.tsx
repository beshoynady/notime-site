/**
 * Stage, sound and lighting, in a section of its own: a control desk under the stage. Each fader that
 * goes up switches its part on: the structures, the sound, the lights, then the screens.
 */
import Image from "next/image";
import { SceneSteps } from "@/components/ui/scene-steps";
import { STAGE_PHOTO } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-stage.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";

/** The truss over the stage: two uprights and the beam between them, with their bracing. */
const TRUSS =
  "M205 14H595M205 38H595M218 14V205M242 14V205M558 14V205M582 14V205M218 38l24 24-24 24 24 24-24 24 24 24-24 24M558 38l24 24-24 24 24 24-24 24 24 24-24 24" +
  Array.from({ length: 13 }, (_, i) => `M${245 + i * 24} 38l12-24 12 24`).join("");

/** The sound spreading from the speakers at the stage's two sides (`side` -1 is the left). */
const waves = (x: number, side: 1 | -1) => [26, 52, 78, 104].map((r) => `M${x + side * r} ${130 - r * 0.75}Q${x + side * r * 1.5} 130 ${x + side * r} ${130 + r * 0.75}`).join("");

export function StageSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const notes = [words.note1, words.note2, words.note3, words.note4];
  return (
    <ServiceSection anchor="stage" className="sg">
      <div className="svc-board svc-beside">
        <ServiceIntro anchor="stage" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          notes={notes}
          lines={notes}
          icons={detail.steps.map((channel) => (
            <span key={channel} className="sg-fader">
              <i />
            </span>
          ))}
          alt={detail.alt}
        >
          <Image src={STAGE_PHOTO} alt="" fill sizes="(min-width: 1200px) 60vw, 100vw" className="object-cover" />
          <div className="sg-screens">
            <i />
            <i />
            <i />
          </div>
          <svg className="sg-truss" viewBox="0 0 800 447">
            <path d={TRUSS} />
          </svg>
          <svg className="sg-sound" viewBox="0 0 800 447">
            <path d={waves(285, -1) + waves(515, 1)} />
          </svg>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half sg-who" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}

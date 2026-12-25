/**
 * Motion graphics, in a section of its own: one very large screen with the words around it. A café's
 * opening is drawn in pencil, plays as a real short video, then shows on a phone and an event's screen.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Film, PencilShots, type FilmWords } from "./creative-production-film";
import "./creative-production-motion.css";

/** The video's step: its four shots, and a moment on the last. */
const FILM_MS = 11000;

export function MotionSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const film: FilmWords = { lines: [words.shot1, words.shot2, words.shot3, words.shot4], brand: words.brand };
  return (
    <ServiceSection anchor="motion" className="mg">
      <div className="svc-board pk sl mg-board">
        <ServiceIntro anchor="motion" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          stepMs={FILM_MS}
          className="pk-scene mg-scene"
        >
          <div className="pk-view mg-sheets">
            <PencilShots words={film} />
          </div>
          <div className="pk-view mg-film">
            <Film words={film} />
          </div>
          <div className="pk-view mg-shown">
            <div className="pk-art">
              <div className="mg-screen">
                <Film words={film} />
              </div>
              <div className="pk-phone">
                <Film words={film} tall />
              </div>
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}

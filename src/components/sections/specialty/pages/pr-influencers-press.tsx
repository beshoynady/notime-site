/**
 * Public relations, in a section of its own: a newspaper's front page. The service's name is the
 * masthead, its promise the headline and the scene the main picture: the press release, the press
 * conference, then the coverage file. The paper is invented and carries no name (owner).
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { PRESS_PHOTOS } from "@/content/specialty-pages/pr-influencers";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Done, Photo } from "../scene-parts";
import "./pr-influencers-press.css";

export function PressSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const { news, conference, cuttings } = PRESS_PHOTOS;
  return (
    <ServiceSection anchor="pr" className="np">
      <div className="svc-board pk np-paper">
        <ServiceIntro anchor="pr" detail={detail} className="np-head" />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene np-scene">
          <div className="pk-view np-desk">
            <div className="pk-art">
              <div className="np-sheet">
                <div>
                  <b>{words.logo}</b>
                  <span>{words.kind}</span>
                </div>
                <strong>{words.headline}</strong>
                {[words.city, words.body, words.contact].map((line, i) => (
                  <p key={line} style={nth(i)}>
                    {line}
                  </p>
                ))}
              </div>
              <Photo photo={news} sizes="300px" className="np-photo" />
              <div className="np-stamps">
                <Done>{words.approved}</Done>
                <Done className="np-sent">{words.sent}</Done>
              </div>
            </div>
          </div>
          <div className="pk-view np-event">
            <div className="np-hall">
              <Photo photo={conference} sizes="(min-width: 768px) 60vw, 640px" />
              <Photo photo={news} sizes="200px" className="np-screen" />
            </div>
          </div>
          <div className="pk-view np-desk">
            <div className="pk-art np-folder">
              <b>{words.folder}</b>
              {[words.cutting1, words.cutting2, words.cutting3].map((title, i) => (
                <div key={title} className="np-cutting" style={nth(i)}>
                  <strong>{title}</strong>
                  <Photo photo={cuttings[i]} sizes="200px" />
                  <i />
                </div>
              ))}
            </div>
          </div>
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half np-who" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
        <p className="np-folio" aria-hidden="true">
          <span>{words.page}</span>
          <span>{words.section}</span>
        </p>
      </div>
    </ServiceSection>
  );
}

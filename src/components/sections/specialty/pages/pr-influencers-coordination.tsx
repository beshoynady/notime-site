/**
 * Coordination, in a section of its own: one road and a van with the client's logo. It stops at the
 * boxes, one for each influencer, at the filming, then at the schedule, where every post is marked as
 * posted. The three stops' signs are the scene's steps.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { DELIVERY_PHOTOS } from "@/content/specialty-pages/pr-influencers";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Done, Photo, Platform, Sign } from "../scene-parts";
import "./pr-influencers-coordination.css";

/** The van, facing where the road goes, with the client's logo on its side. */
function Van({ logo }: { logo: string }) {
  return (
    <div className="rd-van">
      <svg viewBox="0 0 150 82">
        <path d="M52 10h84a8 8 0 0 1 8 8v46H52z" fill="#9c1f2a" />
        <path d="M52 24H30a10 10 0 0 0-8 4L8 44a10 10 0 0 0-2 6v14h46z" fill="#c23b45" />
        <path d="M45 30H31a5 5 0 0 0-4 2L17 44h28z" fill="#e9f1f6" />
        {[32, 116].map((x) => (
          <g key={x}>
            <circle cx={x} cy={66} r={13} fill="#2e2017" />
            <circle cx={x} cy={66} r={5} fill="#fff" />
          </g>
        ))}
      </svg>
      <span>{logo}</span>
    </div>
  );
}

/** The platform each influencer posts on. */
const POSTED_ON = ["instagram", "tiktok", "snapchat"] as const;

export function CoordinationSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const creators = [words.creator1, words.creator2, words.creator3];
  return (
    <ServiceSection anchor="coordination" className="rd">
      <div className="svc-board pk rd-board">
        <ServiceIntro anchor="coordination" detail={detail} className="rd-head" />
        <SceneSteps steps={detail.steps} notes={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene rd-scene">
          <div className="rd-stop rd-boxes">
            <b>{words.boxes}</b>
            {creators.map((creator, i) => (
              <div key={creator} className="rd-box" style={nth(i)}>
                <Photo photo={DELIVERY_PHOTOS.box} sizes="130px" />
                <span>{creator}</span>
              </div>
            ))}
          </div>
          <div className="rd-stop rd-filming">
            <Photo photo={DELIVERY_PHOTOS.filming} sizes="(min-width: 1200px) 480px, 260px" />
          </div>
          <div className="rd-stop rd-posts">
            <div className="pk-phone">
              <span>
                <Platform name="instagram" />
                {words.platform}
              </span>
              <Photo photo={DELIVERY_PHOTOS.post} sizes="260px" />
              <span>
                <Sign name="heart" />
                <Sign name="comment" />
                <Sign name="send" />
              </span>
            </div>
            <ul>
              <li>{words.schedule}</li>
              {creators.map((creator, i) => (
                <li key={creator} style={nth(i)}>
                  <Platform name={POSTED_ON[i]} />
                  <span>{creator}</span>
                  <em>
                    <i>{words.scheduled}</i>
                    <Done>{words.posted}</Done>
                  </em>
                </li>
              ))}
            </ul>
          </div>
          <div className="rd-road" />
          <Van logo={words.logo} />
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half svc-bare" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half svc-bare" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}

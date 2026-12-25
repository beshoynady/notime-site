/**
 * Briefs and content review, in a section of its own: a notebook beside a phone. The brief is written
 * and reaches the phone for approval; then the draft video and the client's note; then the final
 * version, which opens on the box as they asked. The strip on the phone shows the video's order.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { VIDEO_PHOTOS } from "@/content/specialty-pages/pr-influencers";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Done, Photo, Sign } from "../scene-parts";
import "./pr-influencers-briefs.css";

/** The brief's points: what to mention, each with a check, then what to avoid, with a cross; the notebook names both. */
function Points({ words, named }: { words: Record<string, string>; named?: boolean }) {
  return (
    <ul>
      {named && <li className="nb-name">{words.say}</li>}
      {[words.say1, words.say2, words.say3].map((point, i) => (
        <li key={point} style={nth(i)}>
          <Sign name="check" />
          {point}
        </li>
      ))}
      {named && <li className="nb-name nb-avoid">{words.avoid}</li>}
      <li className="nb-avoid" style={nth(3)}>
        <Sign name="cross" />
        {words.avoid1}
      </li>
    </ul>
  );
}

/** The order of the video's parts, with the box marked, and how far it has played. */
function VideoOrder({ title, parts, box }: { title: string; parts: string[]; box: string }) {
  return (
    <div className="nb-order">
      <small>{title}</small>
      <div>
        {parts.map((part) => (
          <span key={part} data-box={part === box || undefined}>
            {part}
          </span>
        ))}
      </div>
      <i />
    </div>
  );
}

export function BriefsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="briefs" className="nb">
      <div className="svc-board pk nb-board">
        <ServiceIntro anchor="briefs" detail={detail} />
        <SceneSteps
          steps={detail.steps}
          lines={[words.line1, words.line2, words.line3]}
          alt={detail.alt}
          example={words.example}
          firstMs={STEP_MS}
          className="pk-scene pk-band nb-scene"
        >
          <div className="pk-art">
            <div className="nb-page">
              <strong>{words.brief}</strong>
              <Points words={words} named />
            </div>
            <div className="nb-notes">
              <p className="pk-view nb-arrives">{words.arrives}</p>
              <p className="pk-view nb-note">
                <small>{words.note}</small>
                {words.noteText}
              </p>
              <p className="pk-view nb-note nb-reply">
                <small>{words.reply}</small>
                {words.replyText}
              </p>
            </div>
            <div className="pk-phone nb-phone">
              <div className="pk-view nb-approval">
                <strong>{words.screen}</strong>
                <Photo photo={VIDEO_PHOTOS.draft} sizes="240px" className="nb-shoe" />
                <Points words={words} />
                <b>{words.approve}</b>
              </div>
              <div className="pk-view nb-video">
                <Photo photo={VIDEO_PHOTOS.draft} sizes="400px" className="nb-shoe" />
                <em>{words.draft}</em>
                <VideoOrder title={words.order} parts={[words.shoe, words.materials, words.box]} box={words.box} />
              </div>
              <div className="pk-view nb-video nb-final">
                <Photo photo={VIDEO_PHOTOS.final} sizes="860px" />
                <Done>{words.approved}</Done>
                <VideoOrder title={words.order} parts={[words.box, words.shoe, words.materials]} box={words.box} />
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

/**
 * Campaign reports, in a section of its own: the printed report, open at full size. The words are on
 * one page; the other turns from the campaign's posts to how people responded, then to what we would
 * change. The chart carries no figures: it is a drawing, not a result.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { POST_PHOTOS } from "@/content/specialty-pages/pr-influencers";
import { nth } from "../frame-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { Photo, Platform, Sign } from "../scene-parts";
import "./pr-influencers-reporting.css";

/** How high each post's likes, comments and shares stand, in percent of the chart. */
const RESPONSE = [
  [55, 30, 22],
  [95, 70, 50],
  [75, 42, 36],
  [48, 34, 20],
];

const NEXT = ["video", "place", "evening"] as const;

export function ReportingSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words, steps } = detail;
  const series = [words.likes, words.comments, words.shares];
  const pages = [
    <div key="posts" className="rp-posts">
      {POST_PHOTOS.map((photo, i) => (
        <div key={photo.src} style={nth(i)}>
          <Photo photo={photo} sizes="(min-width: 768px) 420px, 280px" />
          <b>{words[`post${i + 1}`]}</b>
          <span>
            <Platform name={i % 2 ? "tiktok" : "instagram"} />
            {i % 2 ? words.tiktok : words.instagram}
          </span>
        </div>
      ))}
    </div>,
    <div key="response" className="rp-response">
      <div>
        <b>{words.chart}</b>
        <div className="rp-legend">
          {series.map((name) => (
            <span key={name}>{name}</span>
          ))}
        </div>
        <div className="rp-chart">
          {RESPONSE.map((post, i) => (
            <div key={i} style={nth(i)}>
              {post.map((height, j) => (
                <i key={j} style={{ height: `${height}%` }} />
              ))}
              <span>{words[`bar${i + 1}`]}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="rp-questions">
        <b>{words.questions}</b>
        {[words.question1, words.question2].map((question, i) => (
          <p key={question} style={nth(i)}>
            {question}
          </p>
        ))}
      </div>
    </div>,
    <div key="next" className="rp-next">
      {NEXT.map((sign, i) => (
        <p key={sign} style={nth(i)}>
          <Sign name={sign} />
          {words[`next${i + 1}`]}
        </p>
      ))}
    </div>,
  ];
  return (
    <ServiceSection anchor="reporting" className="rp">
      <div className="svc-board pk svc-beside rp-book">
        <ServiceIntro anchor="reporting" detail={detail} />
        <SceneSteps steps={steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene rp-scene">
          {pages.map((page, i) => (
            <div key={steps[i]} className="pk-view rp-page">
              <div className="rp-top">
                <strong>{steps[i]}</strong>
                <span>{words.campaign}</span>
              </div>
              {page}
              {/* the page before this one, turning away */}
              {i > 0 && <i className="rp-leaf" />}
            </div>
          ))}
        </SceneSteps>
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}

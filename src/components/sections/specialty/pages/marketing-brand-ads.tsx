/**
 * Paid media, in a section of its own: the scene on two thirds of the page, the words on the side
 * opposite Branding's. The audience is chosen for an ad, the ad takes the shape of each place it
 * appears, then two versions are compared and the better one gets more of the budget. No figures.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { CONCERT_PHOTOS } from "@/content/specialty-pages/marketing-brand";
import { cn } from "@/lib/cn";
import { nth } from "../frame-parts";
import { Done, Photo, Platform, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import "./marketing-brand-ads.css";

/** The ad itself, words on its picture; its class gives its shape. */
function Ad({ title, buy, line, second, className }: { title: string; buy?: string; line?: string; second?: boolean; className?: string }) {
  return (
    <div className={cn("pd-ad", className)}>
      <Photo photo={second ? CONCERT_PHOTOS.second : CONCERT_PHOTOS.ad} sizes="(min-width: 1200px) 560px, 340px" />
      <p>
        <b>{title}</b>
        {line}
        {buy && <span>{buy}</span>}
      </p>
    </div>
  );
}

export function AdsSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const audience = [
    { sign: "place", label: words.area, choice: words.area1 },
    { sign: "heart", label: words.interest, choice: words.interest1 },
    { sign: "comment", label: words.language, choice: words.language1 },
  ] as const;
  return (
    <ServiceSection anchor="paid-media" className="pd">
      <div className="svc-board pk mk mk-side pd-board">
        <ServiceIntro anchor="paid-media" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene pd-scene">
          <div className="pk-view">
            <div className="pk-art pd-audience">
              <Ad title={words.ad} buy={words.buy} />
              {audience.map(({ sign, label, choice }, i) => (
                <div key={label} className="pd-choice mk-card" style={nth(i)}>
                  <i>
                    <Sign name={sign} />
                  </i>
                  <p>
                    {label}
                    <b>{choice}</b>
                  </p>
                  <Sign name="check" />
                </div>
              ))}
            </div>
          </div>
          <div className="pk-view">
            <div className="pk-art pd-places">
              <div style={nth(0)}>
                <div className="pk-phone">
                  <Ad title={words.ad} buy={words.buy} />
                </div>
                <p>
                  <Platform name="instagram" />
                  {words.place1}
                </p>
              </div>
              <div style={nth(1)}>
                <div className="pd-result mk-card">
                  <p>
                    {words.sponsored}
                    <b>{words.result}</b>
                    <span>{words.about}</span>
                  </p>
                  <Photo photo={CONCERT_PHOTOS.ad} sizes="200px" />
                </div>
                <p>
                  <Sign name="search" />
                  {words.place2}
                </p>
              </div>
              <div style={nth(2)}>
                <div className="pd-video">
                  <Ad title={words.ad} className="pd-wide" />
                  <i>
                    <Sign name="play" />
                  </i>
                  <u />
                </div>
                <p>
                  <Platform name="youtube" />
                  {words.place3}
                </p>
              </div>
            </div>
          </div>
          <div className="pk-view">
            <div className="pk-art pd-compare">
              {[words.buy, words.ad2].map((title, i) => (
                <div key={title} className="mk-card">
                  {i === 0 && <Done>{words.best}</Done>}
                  <Ad title={title} line={words.ad} second={i === 1} />
                  <p>
                    {words.response}
                    <u />
                  </p>
                  <p>
                    {words.budget}
                    <u />
                  </p>
                </div>
              ))}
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

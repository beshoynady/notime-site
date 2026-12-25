/**
 * Digital marketing, in a section of its own: a browser as wide as the page. A search is typed and the
 * client's website is found among the results, never first; its page is improved point by point; then
 * the report shows the visits rising. No figures, and no promised place in the results.
 */
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { DESERT_PHOTOS } from "@/content/specialty-pages/marketing-brand";
import { cn } from "@/lib/cn";
import { nth } from "../frame-parts";
import { Photo, Sign } from "../scene-parts";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { DuneMark } from "./marketing-brand-parts";
import "./marketing-brand-search.css";

/** The visits line; it rises to the right in both languages, as time runs on a chart. */
const VISITS = "M8 181L116 168L224 174L331 126L439 109L561 63L682 25";

export function SearchSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="digital-marketing" className="dm">
      <div className="svc-board svc-bare pk mk dm-board">
        <ServiceIntro anchor="digital-marketing" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} example={words.example} firstMs={STEP_MS} className="pk-scene dm-scene">
          <div className="pk-art dm-browser">
            <div className="dm-bar">
              <i />
              <i />
              <i />
              <p>
                {[words.tab1, words.tab2, words.tab3].map((tab) => (
                  <span key={tab}>{tab}</span>
                ))}
              </p>
            </div>
            <div className="dm-window">
              <div className="pk-view dm-results">
                <p className="dm-query">
                  <Sign name="search" />
                  <span>{words.query}</span>
                </p>
                {[1, 2, 3].map((n) => (
                  <div key={n} className={cn("dm-result", n === 2 && "dm-ours")} style={nth(n - 1)}>
                    <p>
                      {words[`from${n}`]}
                      <b>{words[`result${n}`]}</b>
                      <span>{words[`about${n}`]}</span>
                    </p>
                    {n === 2 && <Photo photo={DESERT_PHOTOS.result} sizes="200px" />}
                  </div>
                ))}
              </div>
              <div className="pk-view dm-site">
                <div className="dm-page">
                  <div>
                    <b>
                      <DuneMark />
                      {words.brand}
                    </b>
                    <strong>{words.headline}</strong>
                    <p>{words.text}</p>
                    <em>{words.buy}</em>
                  </div>
                  <Photo photo={DESERT_PHOTOS.page} sizes="(min-width: 768px) 440px, 260px" />
                </div>
                <ul>
                  <li>{words.better}</li>
                  {[words.better1, words.better2, words.better3, words.better4].map((point, i) => (
                    <li key={point} style={nth(i)}>
                      {point}
                      <i>
                        <Sign name="check" />
                      </i>
                      <u />
                    </li>
                  ))}
                </ul>
              </div>
              <div className="pk-view dm-report">
                <div className="dm-visits mk-card">
                  <p>
                    <b>{words.visits}</b>
                    <span>{words.rising}</span>
                  </p>
                  <svg viewBox="0 0 690 210" preserveAspectRatio="none" aria-hidden="true">
                    <path d="M0 52H690M0 105H690M0 157H690M0 208H690" stroke="#e8dcc4" strokeWidth={1.5} />
                    <path d={`${VISITS}V210H8Z`} className="dm-area" />
                    <path d={VISITS} pathLength={100} className="dm-line" />
                  </svg>
                </div>
                <div className="dm-queries mk-card">
                  <b>{words.queries}</b>
                  {[words.query, words.query2, words.query3].map((query, i) => (
                    <p key={query} style={nth(i)}>
                      {query}
                      <u />
                    </p>
                  ))}
                </div>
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

/**
 * UX review and redesign, in a section of its own (D325): one phone in the middle with a line that
 * wipes a clinic's old booking page into the new one. The four problems stand on one side and their
 * answers on the other, in the same order.
 */
import { CompareSteps } from "@/components/ui/compare-steps";
import "./software-digital-ux.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { LineIcon } from "./software-digital-icons";
import { Phone, PhoneBar, screenWords } from "./software-digital-parts";
import { Finding, OldPage } from "./software-digital-screens";

type Words = Record<string, string>;

const PAIRS = [1, 2, 3, 4];

/** How much of the new page shows at each step; at the first the line stands on the phone's edge, clear of the old page's words. */
const STOPS = [3, 50, 100];

/** The clinic's new booking page: the department, the free times, then one clear button. */
function NewPage({ words }: { words: Words }) {
  return (
    <>
      <PhoneBar>
        <strong>{words.clinic}</strong>
        <LineIcon name="user" />
      </PhoneBar>
      <div className="sws-pad ux-new">
        <strong className="sws-big">{words.book}</strong>
        <p className="ux-parts">
          <span data-on>{words.part1}</span>
          <span>{words.part2}</span>
          <span>{words.part3}</span>
        </p>
        <p className="ux-doctor">
          <LineIcon name="user" />
          <span>
            <b>{words.doctor}</b>
            <small>{words.next}</small>
          </span>
        </p>
        <b>{words.pick}</b>
        <p className="ux-times">
          {[1, 2, 3, 4].map((n) => (
            <span key={n} data-on={n === 2 || undefined}>
              {words[`time${n}`]}
            </span>
          ))}
        </p>
        <p className="ux-message">
          <LineIcon name="check" />
          {words.message}
        </p>
        <em className="sws-cta">{words.confirm}</em>
      </div>
    </>
  );
}

/** One side of the comparison: its four points, numbered like the ones they face. */
function Points({ side, title, words }: { side: "bad" | "good"; title: string; words: Words }) {
  return (
    <div className={`ux-points ux-${side}`}>
      <h3>{title}</h3>
      <ol>
        {PAIRS.map((n) => (
          <li key={n}>
            <Finding n={n} />
            {words[`${side}${n}`]}
          </li>
        ))}
      </ol>
    </div>
  );
}

export async function UxSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const old = await screenWords("ux");
  return (
    <ServiceSection anchor="ux" className="ux">
      <ServiceIntro anchor="ux" detail={detail} className="ux-intro" />
      <div className="sws ux-scene" data-client="clinic">
        <CompareSteps
          steps={detail.steps}
          stops={STOPS}
          alt={detail.alt}
          label={words.line}
          before={
            <Phone>
              <OldPage words={old} />
            </Phone>
          }
          after={
            <Phone>
              <NewPage words={words} />
            </Phone>
          }
        />
      </div>
      <Points side="bad" title={words.before} words={words} />
      <Points side="good" title={words.after} words={words} />
      <ServiceGets detail={detail} heading={labels.gets} className="svc-bare ux-gets" />
      <ServiceWho detail={detail} heading={labels.who} className="svc-bare ux-who" />
      <RequestButton label={labels.request} href={requestHref} />
    </ServiceSection>
  );
}

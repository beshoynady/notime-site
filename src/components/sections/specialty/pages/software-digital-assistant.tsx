/**
 * AI solutions, in a section of its own (D325): the section is a conversation. A client's four
 * questions and our answers come in one after another, each beside a small example of the thing at
 * work. It is all real text, with no steps to press.
 */
import type { ReactNode } from "react";
import { RevealSteps } from "@/components/ui/reveal-steps";
import "./software-digital-assistant.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "./software-digital-details";
import { LineIcon, type LineIconName } from "./software-digital-icons";

type Words = Record<string, string>;

/** What a booking goes through by itself. */
const FLOW: LineIconName[] = ["chat", "calendar", "file", "team"];

/** The arrow between one stage and the next, pointing the way the page is read. */
function Arrow() {
  return (
    <svg viewBox="0 0 24 24" className="ai-arrow" aria-hidden="true">
      <path d="M5 12h14M14 7l5 5-5 5" />
    </svg>
  );
}

/** The four examples, in the questions' order. */
function examples(words: Words): ReactNode[] {
  return [
    <>
      <span className="ai-visitor">{words.ask}</span>
      <span className="ai-pill">{words.reply}</span>
    </>,
    <>
      <span className="ai-pill">{words.from1}</span>
      <span className="ai-pill">{words.from2}</span>
      <span className="ai-pill">{words.from3}</span>
      <Arrow />
      <span className="ai-pill ai-done">{words.answered}</span>
      <span className="ai-pill ai-staff">{words.toStaff}</span>
    </>,
    FLOW.map((icon, i) => (
      <span key={icon} className="ai-stage">
        {i > 0 && <Arrow />}
        <LineIcon name={icon} />
        {words[`flow${i + 1}`]}
      </span>
    )),
    <>
      <span className="ai-visitor">{words.policy}</span>
      <Arrow />
      <span className="ai-pill">
        <LineIcon name="file" />
        {words.source}
      </span>
    </>,
  ];
}

export function AssistantSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="ai-consulting" className="ai">
      <div className="ai-top">
        <span className="ai-mark">
          <LineIcon name="spark" />
        </span>
        <ServiceIntro anchor="ai-consulting" detail={detail} />
      </div>
      <RevealSteps
        className="ai-talk"
        label={detail.alt}
        items={examples(words).map((example, i) => (
          <>
            <p className="ai-question">{words[`q${i + 1}`]}</p>
            <p className="ai-answer">{words[`a${i + 1}`]}</p>
            <div className="ai-example">{example}</div>
          </>
        ))}
      />
      <ServiceGets detail={detail} heading={labels.gets} className="svc-bare ai-gets" />
      <ServiceWho detail={detail} heading={labels.who} className="svc-bare ai-who" />
      <RequestButton label={labels.request} href={requestHref} />
    </ServiceSection>
  );
}

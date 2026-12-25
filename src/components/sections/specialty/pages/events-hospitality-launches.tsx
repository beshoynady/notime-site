/**
 * Launches, in a section of its own: the printed invitation, open on the table. The words are on one
 * leaf. On the other the event happens: the invitation in its envelope, the car revealed, then the
 * same car on show in a shopping mall.
 */
import Image from "next/image";
import type { CSSProperties } from "react";
import { SceneSteps, STEP_MS } from "@/components/ui/scene-steps";
import { LAUNCH_PHOTOS } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-launches.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";

/** The invitation, half out of its envelope: the envelope's back is behind the card, its pocket over the card's foot. */
function Invitation({ words }: { words: Record<string, string> }) {
  return (
    <div className="ln-view">
      <svg viewBox="0 0 762 429" preserveAspectRatio="xMidYMax slice">
        <path d="M120 190L381 6 642 190V429H120Z" fill="#7f1721" />
      </svg>
      <div className="ln-card">
        <div>
          <b>{words.logo}</b>
          <span>{words.invite}</span>
          <strong>
            {words.event1}
            <br />
            {words.event2}
          </strong>
          <em>
            {words.date}
            <br />
            {words.place}
          </em>
          <small>{words.reply}</small>
        </div>
      </div>
      <svg viewBox="0 0 762 429" preserveAspectRatio="xMidYMax slice">
        <path d="M120 392L381 414 642 392V429H120Z" fill="#9c1f2a" />
      </svg>
    </div>
  );
}

export function LaunchesSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  return (
    <ServiceSection anchor="launches" className="ln">
      <div className="svc-board svc-beside ln-paper">
        <ServiceIntro anchor="launches" detail={detail} />
        <SceneSteps steps={detail.steps} lines={[words.line1, words.line2, words.line3]} alt={detail.alt} firstMs={STEP_MS} className="ln-leaf">
          <Invitation words={words} />
          {LAUNCH_PHOTOS.map(({ photo, focus }) => (
            <div key={photo} className="ln-view">
              <Image src={photo} alt="" fill sizes="(min-width: 1200px) 60vw, 130vw" className="object-cover" style={{ "--focus": focus } as CSSProperties} />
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

/**
 * Conferences, in a section of its own: the day's programme in four bands across the screen, from the
 * morning's welcome to the evening's awards. The bands open in turn, each with its hour and what the
 * team does then.
 */
import { CONFERENCE_DAY } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-conferences.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, type ServiceSectionProps } from "../service-section";
import { DayBands } from "./events-hospitality-bands";

export function ConferencesSection({ detail, labels, requestHref }: ServiceSectionProps) {
  const { words } = detail;
  const bands = CONFERENCE_DAY.map((band, i) => ({
    ...band,
    name: detail.steps[i],
    part: words[`part${i + 1}`],
    text: words[`text${i + 1}`],
    alt: words[`alt${i + 1}`],
  }));
  return (
    <ServiceSection anchor="conferences" className="cf">
      <ServiceIntro anchor="conferences" detail={detail} className="cf-intro" />
      <DayBands bands={bands} label={detail.alt} />
      <ServiceGets detail={detail} heading={labels.gets} className="svc-bare cf-gets" />
      <RequestButton label={detail.request ?? labels.request} href={requestHref} />
    </ServiceSection>
  );
}

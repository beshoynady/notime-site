/**
 * Hospitality, in a section of its own: a large round brass tray turns and brings each kind of
 * hospitality to the front (events-hospitality-tray.tsx), with the words in the corners beside it.
 */
import { TRAY } from "@/content/specialty-pages/events-hospitality";
import "./events-hospitality-hospitality.css";
import { RequestButton, ServiceGets, ServiceIntro, ServiceSection, ServiceWho, type ServiceSectionProps } from "../service-section";
import { TurningTray } from "./events-hospitality-tray";

export function HospitalitySection({ detail, labels, requestHref }: ServiceSectionProps) {
  const dishes = TRAY.map((dish, i) => ({ ...dish, name: detail.steps[i], text: detail.words[`line${i + 1}`] }));
  return (
    <ServiceSection anchor="hospitality" className="hs">
      <div className="svc-board">
        <ServiceIntro anchor="hospitality" detail={detail} />
        <TurningTray dishes={dishes} alt={detail.alt} />
        <ServiceGets detail={detail} heading={labels.gets} className="svc-half hs-gets" />
        <ServiceWho detail={detail} heading={labels.who} className="svc-half hs-who" />
        <RequestButton label={detail.request ?? labels.request} href={requestHref} />
      </div>
    </ServiceSection>
  );
}

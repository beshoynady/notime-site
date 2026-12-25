/** Events & Hospitality's services, each in a section of its own under the stage (`events-services.md`). */
import type { DetailsProps } from "../frame-parts";
import type { ServiceSectionProps } from "../service-section";
import "./events-hospitality-board.css";
import { CelebrationsSection } from "./events-hospitality-celebrations";
import { ConferencesSection } from "./events-hospitality-conferences";
import { ExhibitionsSection } from "./events-hospitality-exhibitions";
import { HospitalitySection } from "./events-hospitality-hospitality";
import { LaunchesSection } from "./events-hospitality-launches";
import { RobotsSection } from "./events-hospitality-robots";
import { StageSection } from "./events-hospitality-stage";

/** The sections in the menu's order; the robots follow the launches they belong to. */
export function EventsServiceSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  const of = (anchor: string): ServiceSectionProps => ({ detail: sections[anchor], labels, requestHref });
  return (
    <>
      <ConferencesSection {...of("conferences")} />
      <ExhibitionsSection {...of("exhibitions")} />
      <LaunchesSection {...of("launches")} />
      <RobotsSection {...of("robots")} />
      <CelebrationsSection {...of("celebrations")} />
      <HospitalitySection {...of("hospitality")} />
      <StageSection {...of("stage")} />
    </>
  );
}

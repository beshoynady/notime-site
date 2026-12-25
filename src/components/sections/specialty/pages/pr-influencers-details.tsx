/**
 * PR & Influencers' services, each in a section of its own under the stories (`influence-services.md`).
 * Together they tell one campaign, a new perfume's launch, from the press release to the report.
 */
import type { DetailsProps } from "../frame-parts";
import type { ServiceSectionProps } from "../service-section";
import "../service-board.css";
import "./pr-influencers-board.css";
import { BriefsSection } from "./pr-influencers-briefs";
import { CoordinationSection } from "./pr-influencers-coordination";
import { MatchingSection } from "./pr-influencers-matching";
import { PlanningSection } from "./pr-influencers-planning";
import { PressSection } from "./pr-influencers-press";
import { ReportingSection } from "./pr-influencers-reporting";

/** The sections in the menu's order. */
export function InfluenceServiceSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  const of = (anchor: string): ServiceSectionProps => ({ detail: sections[anchor], labels, requestHref });
  return (
    <>
      <PressSection {...of("pr")} />
      <PlanningSection {...of("campaign-planning")} />
      <MatchingSection {...of("matching")} />
      <BriefsSection {...of("briefs")} />
      <CoordinationSection {...of("coordination")} />
      <ReportingSection {...of("reporting")} />
    </>
  );
}

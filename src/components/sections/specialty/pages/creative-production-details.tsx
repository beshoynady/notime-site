/**
 * Visual Production's services, each in a section of its own under the stage
 * (`production-services.md`). Each works on another example, named in its scene: a wedding, a
 * restaurant's menu, a café opening, a perfume brand's campaign, an awards stage and an interview.
 */
import type { DetailsProps } from "../frame-parts";
import type { ServiceSectionProps } from "../service-section";
import "../service-board.css";
import "../scene-board.css";
import "./creative-production-board.css";
import { AiSection } from "./creative-production-ai";
import { MotionSection } from "./creative-production-motion";
import { PhotographySection } from "./creative-production-photography";
import { RentalSection } from "./creative-production-rental";
import { SetsSection } from "./creative-production-sets";
import { VideoSection } from "./creative-production-video";

/** The sections in the menu's order. */
export function ProductionServiceSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  const of = (anchor: string): ServiceSectionProps => ({ detail: sections[anchor], labels, requestHref });
  return (
    <>
      <VideoSection {...of("video")} />
      <PhotographySection {...of("photography")} />
      <MotionSection {...of("motion")} />
      <AiSection {...of("ai-content")} />
      <SetsSection {...of("set-design")} />
      <RentalSection {...of("rental")} />
    </>
  );
}

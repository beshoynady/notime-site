/** Events & Hospitality's services, each in a section of its own under the stage (`events-services.md`). */
import type { DetailsProps } from "../frame-parts";
import { ConferencesSection } from "./events-hospitality-conferences";

/** The sections built so far, in the menu's order. */
export function EventsServiceSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  return <ConferencesSection detail={sections.conferences} labels={labels} requestHref={requestHref} />;
}

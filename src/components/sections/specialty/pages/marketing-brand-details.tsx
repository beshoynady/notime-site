/**
 * Marketing & Social Media's services, each in a section of its own under the wall
 * (`marketing-services.md`). Each works for another kind of client, named in its scene
 * as an example: a shop, a café, a restaurant, a desert tour company and a concert.
 */
import type { DetailsProps } from "../frame-parts";
import type { ServiceSectionProps } from "../service-section";
import "../service-board.css";
import "../scene-board.css";
import "./marketing-brand-board.css";
import { AdsSection } from "./marketing-brand-ads";
import { ContentSection } from "./marketing-brand-content";
import { IdentitySection } from "./marketing-brand-identity";
import { SearchSection } from "./marketing-brand-search";
import { SocialSection } from "./marketing-brand-social";

/** The sections in the menu's order. */
export function MarketingServiceSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  const of = (anchor: string): ServiceSectionProps => ({ detail: sections[anchor], labels, requestHref });
  return (
    <>
      <IdentitySection {...of("branding")} />
      <ContentSection {...of("content-strategy")} />
      <SocialSection {...of("social")} />
      <SearchSection {...of("digital-marketing")} />
      <AdsSection {...of("paid-media")} />
    </>
  );
}

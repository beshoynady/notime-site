/** Websites & Apps' services, each in a section of its own under the stage (owner, D325). */
import type { DetailsProps } from "../frame-parts";
import { AppsSection } from "./software-digital-apps";
import { AssistantSection } from "./software-digital-assistant";
import { DesktopAppsSection } from "./software-digital-desktop";
import { QrMenuSection } from "./software-digital-menu";
import { StoresSection } from "./software-digital-stores";
import { SystemsSection } from "./software-digital-systems";
import { UxSection } from "./software-digital-ux";
import { WebsitesSection } from "./software-digital-websites";

/** The sections, in the menu's order. */
export function ServiceDetailSections({ details, requestHref }: DetailsProps) {
  const { labels, sections } = details;
  const shared = { labels, requestHref };
  return (
    <>
      <WebsitesSection detail={sections.websites} {...shared} />
      <AppsSection detail={sections.apps} {...shared} />
      <DesktopAppsSection detail={sections["desktop-apps"]} {...shared} />
      <SystemsSection detail={sections.systems} {...shared} />
      <StoresSection detail={sections["e-commerce"]} {...shared} />
      <QrMenuSection detail={sections["qr-menu"]} {...shared} />
      <UxSection detail={sections.ux} {...shared} />
      <AssistantSection detail={sections["ai-consulting"]} {...shared} />
    </>
  );
}

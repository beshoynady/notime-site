/**
 * Websites & Apps' services, each in a section of its own under the stage (owner, D325): a full
 * explanation, what the client receives, who it suits and one button, with a layout and a scene that
 * belong to that service alone. What they share is here: the type, the check list and the button.
 */
import "./software-digital-details.css";
import type { ReactNode } from "react";
import type { ServiceDetail } from "@/content/specialty-pages";
import { ButtonLink } from "@/components/ui/button-link";
import { cn } from "@/lib/cn";
import type { DetailsProps } from "../frame-parts";
import { LineIcon } from "./software-digital-icons";
import { AppsSection } from "./software-digital-apps";
import { AssistantSection } from "./software-digital-assistant";
import { DesktopAppsSection } from "./software-digital-desktop";
import { QrMenuSection } from "./software-digital-menu";
import { StoresSection } from "./software-digital-stores";
import { SystemsSection } from "./software-digital-systems";
import { UxSection } from "./software-digital-ux";
import { WebsitesSection } from "./software-digital-websites";

/** What every service's section receives: its own copy, the headings they share, and the request's address. */
export interface ServiceSectionProps {
  detail: ServiceDetail;
  labels: DetailsProps["details"]["labels"];
  requestHref: string;
}

/** A service's section, with the anchor every link to that service lands on, named by its heading. */
export function ServiceSection({ anchor, className, children }: { anchor: string; className: string; children: ReactNode }) {
  return (
    <section id={anchor} className={cn("svc", className)} aria-labelledby={`${anchor}-title`}>
      {children}
    </section>
  );
}

/** The service's name and its full explanation. */
export function ServiceIntro({ anchor, detail, className }: { anchor: string; detail: ServiceDetail; className?: string }) {
  return (
    <div className={cn("svc-text", className)}>
      <h2 id={`${anchor}-title`}>{detail.title}</h2>
      <p>{detail.what}</p>
    </div>
  );
}

/** What the client receives, as a check list. */
function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="svc-checks">
      {items.map((item) => (
        <li key={item}>
          <LineIcon name="check" />
          {item}
        </li>
      ))}
    </ul>
  );
}

/** What the service includes, under its heading. */
export function ServiceGets({ detail, heading, className }: { detail: ServiceDetail; heading: string; className?: string }) {
  return (
    <div className={cn("svc-text", className)}>
      <h3>{heading}</h3>
      <CheckList items={detail.gets} />
    </div>
  );
}

/** Who the service is for, under its heading; `children` follows it. */
export function ServiceWho({ detail, heading, className, children }: { detail: ServiceDetail; heading: string; className?: string; children?: ReactNode }) {
  return (
    <div className={cn("svc-text", className)}>
      <h3>{heading}</h3>
      <p>{detail.who}</p>
      {children}
    </div>
  );
}

/** The section's one button, to Contact with the specialty chosen. */
export function RequestButton({ label, href }: { label: string; href: string }) {
  return (
    <ButtonLink href={href} className="svc-request">
      {label}
    </ButtonLink>
  );
}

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

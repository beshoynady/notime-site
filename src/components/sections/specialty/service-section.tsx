/**
 * What the services' own sections share, on every page that has them (owner, D325): the section with
 * its anchor, the name and the full explanation, what the service includes, who it is for, and one
 * button. The layout and the scene belong to each service alone, in its page's own module.
 */
import "./service-section.css";
import type { ReactNode } from "react";
import type { ServiceDetail } from "@/content/specialty-pages";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ChatIcon } from "@/components/ui/icons";
import { contact } from "@/config/contact";
import { cn } from "@/lib/cn";
import { waHref } from "@/lib/whatsapp";
import type { DetailsProps } from "./frame-parts";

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

/** The service's name, or its name small over what we do for it, and its full explanation. */
export function ServiceIntro({ anchor, detail, className }: { anchor: string; detail: ServiceDetail; className?: string }) {
  return (
    <div className={cn("svc-text", className)}>
      <h2 id={`${anchor}-title`}>
        {detail.name && <span className="svc-name">{detail.name}</span>}
        {detail.title}
      </h2>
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
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12.5l4.5 4.5L19 7" />
          </svg>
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

/** The section's one button: to Contact with the specialty chosen, or to WhatsApp with `message` written. */
export function RequestButton({ label, href, message }: { label: string; href: string; message?: string }) {
  const chat = message && waHref(contact.whatsapp, message);
  if (chat) {
    return (
      <a href={chat} target="_blank" rel="noopener" className={buttonClass(undefined, undefined, "svc-request")}>
        <ChatIcon />
        {label}
      </a>
    );
  }
  return (
    <ButtonLink href={href} className="svc-request">
      {label}
    </ButtonLink>
  );
}

/**
 * The services section: its heading, then the page's own stage (`PageKinds.Services`,
 * `specialty-layouts.md`).
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { SERVICES_ID } from "./frame-parts";

/** The section with its heading, around the stage; `oneScreen` puts both on one screen from 1024px. */
export function ServicesSection({ title, lead, oneScreen, children }: { title: string; lead: string; oneScreen?: boolean; children: ReactNode }) {
  return (
    <section id={SERVICES_ID} className={cn("sp-sec sp-stage", oneScreen && "sp-one")} aria-labelledby="sp-sv-title">
      <div className="sp-box">
        <div className="sp-sv-head">
          <h2 id="sp-sv-title" className="sp-h2">
            {title}
          </h2>
          <p className="sp-lead">{lead}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

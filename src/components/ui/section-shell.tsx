/**
 * A page section on one of the two light grounds (D201), with an optional dune edge on top.
 * Ivory for long sections, champagne for closers and the footer.
 */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { DuneEdge } from "./dune-edge";

type Ground = "ivory" | "champagne";

const grounds: Record<Ground, string> = {
  ivory: "bg-ivory text-ivory",
  champagne: "bg-champagne text-champagne",
};

export function SectionShell({
  ground = "ivory",
  dune = false,
  as: Tag = "section",
  className,
  children,
  id,
  labelledBy,
}: {
  ground?: Ground;
  /** Draw the dune edge on the top border, in this section's ground colour. */
  dune?: boolean;
  as?: "section" | "footer" | "div";
  className?: string;
  children: ReactNode;
  id?: string;
  /** The id of the heading that names this section. */
  labelledBy?: string;
}) {
  return (
    // `text-*` sets the dune's fill (currentColor); the content resets it to espresso.
    <Tag className={cn("relative", grounds[ground], className)} id={id} aria-labelledby={labelledBy}>
      {dune && <DuneEdge className="-top-[23px] h-6 md:-top-[39px] md:h-10" />}
      <div className="text-espresso">{children}</div>
    </Tag>
  );
}

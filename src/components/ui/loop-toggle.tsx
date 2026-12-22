"use client";

/**
 * The pause/play button for a section's endless loops (D244, WCAG 2.2.2): the ring, the story fan,
 * the markets map and the hero logo. One click stops every loop in its `data-loop` section, CSS and
 * SMIL alike, until it is clicked again (it marks the section `data-paused`; globals.css and
 * syncSvgLoops do the rest). It looks like the video button (D228). Under reduced motion the loops
 * already rest, so it is hidden. The caller places it with `className` in a quiet corner, on the
 * end side. `describedBy` names what it stops, where several such buttons share one label.
 */
import { useTranslations } from "next-intl";
import { useState, type MouseEvent } from "react";
import { syncSvgLoops } from "@/components/motion/loops";
import { PauseButton } from "@/components/ui/pause-button";
import { cn } from "@/lib/cn";

export function LoopToggle({ className, describedBy }: { className?: string; describedBy?: string }) {
  const t = useTranslations("loops");
  const [paused, setPaused] = useState(false);

  /** Pauses or restarts every loop in the button's section. */
  const toggle = (e: MouseEvent<HTMLButtonElement>) => {
    const section = e.currentTarget.closest<HTMLElement>("[data-loop]");
    if (!section) return;
    const next = !paused;
    section.toggleAttribute("data-paused", next);
    syncSvgLoops(section);
    setPaused(next);
  };

  return (
    <PauseButton playing={!paused} label={paused ? t("play") : t("pause")} onClick={toggle} aria-describedby={describedBy} className={cn("motion-reduce:hidden", className)} />
  );
}

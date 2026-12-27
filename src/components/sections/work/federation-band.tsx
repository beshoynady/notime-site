"use client";

/**
 * The federation's campaign posts in a band that slides past without a break (work.css). A second,
 * silent copy of the posts follows the first. The photos load together as the band comes near, so
 * none slides in empty. Under reduced motion it is a still row that scrolls by hand.
 */
import Image from "next/image";
import { useLocale } from "next-intl";
import { useRef } from "react";
import { ScrollRail } from "@/components/ui/scroll-rail";
import { federationPosts } from "@/content/work";
import { useNear } from "@/hooks/use-near";
import type { Locale } from "@/lib/locale";

/** `label` names the row for screen readers when it scrolls by hand. */
export function FederationBand({ label }: { label: string }) {
  const locale = useLocale() as Locale;
  const band = useRef<HTMLDivElement>(null);
  const near = useNear(band);

  const posts = (repeat: boolean) =>
    federationPosts.map(({ src, width, height, alt }) => (
      <Image
        key={`${src}-${repeat}`}
        src={src}
        alt={repeat ? "" : alt[locale]}
        aria-hidden={repeat || undefined}
        width={width}
        height={height}
        sizes="(min-width: 1024px) 352px, 264px"
        loading={near ? "eager" : "lazy"}
      />
    ));

  return (
    <ScrollRail ref={band} className="wk-band" label={label}>
      <div className="wk-band-track">
        {posts(false)}
        {posts(true)}
      </div>
    </ScrollRail>
  );
}

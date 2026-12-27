/** The parts every project's section on Work is made of: the section, its words, a picture and a clip. */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties, ReactNode } from "react";
import { InViewVideo } from "@/components/ui/in-view-video";
import type { WorkClip, WorkPicture, WorkSlug } from "@/content/work";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";

/** How a picture arrives (work.css): from below or above, unrolling, from the side, or growing. */
type Enter = "up" | "down" | "unroll" | "side" | "grow";

/** One screen of a project, on Ivory or Champagne. Its pictures arrive once, when it comes into view. */
export function ProjectSection({
  id,
  ground,
  labelledBy,
  className,
  loops = false,
  children,
}: {
  id?: WorkSlug;
  ground: "ivory" | "champagne";
  labelledBy: string;
  className?: string;
  /** Something in it moves without end: it stops off screen and with the section's LoopToggle. */
  loops?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} data-reveal data-loop={loops || undefined} aria-labelledby={labelledBy} className={cn("wk-sec", ground === "ivory" ? "bg-ivory" : "bg-champagne", className)}>
      {children}
    </section>
  );
}

/** The id of a project's heading, which names its section. */
export const titleId = (slug: WorkSlug) => `${slug}-title`;

/** A project's name and its one large line, with anything that follows them. */
export function ProjectTitle({ slug, children }: { slug: WorkSlug; children?: ReactNode }) {
  const t = useTranslations(`workPage.projects.${slug}`);
  return (
    <div className="wk-text">
      <h2 id={titleId(slug)} className="wk-h2">
        {t("name")}
      </h2>
      <p className="wk-message">{t("message")}</p>
      {children}
    </div>
  );
}

/** What we did, why it matters and what the client gains: one under the other, or `across` in three columns. */
export function ProjectFacts({ slug, across = false }: { slug: WorkSlug; across?: boolean }) {
  const t = useTranslations("workPage");
  return (
    <dl className={cn("wk-facts", across && "wk-facts-across")}>
      {(["did", "matters", "gain"] as const).map((fact) => (
        <div key={fact}>
          <dt>{t(`labels.${fact}`)}</dt>
          <dd>{t(`projects.${slug}.${fact}`)}</dd>
        </div>
      ))}
    </dl>
  );
}

interface FrameProps {
  enter: Enter;
  /** Its place in the section's arrival: each one starts 70ms after the one before. */
  order?: number;
}

/** A frame's shape and place in the arrival, for work.css. */
const frameStyle = ({ width, height }: WorkPicture, order: number) => ({ "--ratio": width / height, "--order": order }) as CSSProperties;

/** A photo, always shown whole in its own shape. With a `caption`, the two stand together. */
export function Picture({ picture, enter, order = 0, sizes, caption, className }: FrameProps & { picture: WorkPicture; sizes: string; caption?: string; className?: string }) {
  const locale = useLocale() as Locale;
  const Frame = caption ? "div" : "figure";
  const frame = (
    <Frame className={cn("wk-frame wk-enter", `wk-${enter}`, className)} style={frameStyle(picture, order)}>
      <Image src={picture.src} alt={picture.alt[locale]} width={picture.width} height={picture.height} sizes={sizes} />
    </Frame>
  );
  if (!caption) return frame;
  return (
    <figure>
      {frame}
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

/** A silent clip that plays while it is on screen, with its pause button. Screen readers get its description. */
export function Clip({ clip, enter, order = 0 }: FrameProps & { clip: WorkClip }) {
  const locale = useLocale() as Locale;
  return (
    <figure className={cn("wk-frame wk-enter", `wk-${enter}`)} style={frameStyle(clip.picture, order)}>
      <InViewVideo src={clip.src} poster={clip.picture.src} toggleClassName="wk-toggle" />
      <figcaption className="sr-only">{clip.picture.alt[locale]}</figcaption>
    </figure>
  );
}

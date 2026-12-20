/**
 * The film: a clip of NO TIME's promotional film for Ultimate Power Solution. On desktop the
 * frame opens from a rounded window to the full screen as it scrolls in, and the video plays
 * while in view. Phones show the still, as the prototype does, with the text below it.
 */
import Image from "next/image";
import { useTranslations } from "next-intl";
import { InViewVideo } from "@/components/ui/in-view-video";
import { revealDelay } from "@/lib/reveal";

export function Film() {
  const t = useTranslations("home.film");
  return (
    <section className="hm-sec hm-film" data-reveal aria-labelledby="film-title">
      <div className="hm-film-frame">
        <Image src="/images/work/showreel.webp" alt="" fill sizes="100vw" className="object-cover" />
        <InViewVideo src="/video/showreel.webm" poster="/images/work/showreel.webp" toggleClassName="hm-film-toggle max-lg:hidden" />
      </div>
      <div className="hm-film-text">
        <h2 id="film-title" className="hm-h2 rv" style={revealDelay(0.08)}>
          {t("title")}
        </h2>
        <p className="rv" style={revealDelay(0.2)}>
          {t("lead")}
        </p>
      </div>
    </section>
  );
}

/**
 * The story: one team from the first idea to the big day, the range of the work, and the line the
 * name comes with. Beside it, three real project photos stand in a slowly turning 3D fan (it holds
 * still while hovered, and its pause button stops it, D244).
 */
import Image from "next/image";
import { useTranslations } from "next-intl";
import { NextDune } from "@/components/ui/dune-edge";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { listStoryPhotos } from "@/content/about";
import { revealStep } from "@/lib/reveal";

export function AboutStory() {
  const t = useTranslations("aboutPage.story");
  return (
    <section className="ab-sec ab-story" data-reveal data-loop aria-labelledby="story-title">
      <div className="ab-box ab-story-in">
        <div>
          <h2 id="story-title" className="ab-h2 rv">
            {t("title")}
          </h2>
          <p className="ab-big rv" style={revealStep(1)}>
            {t("big")}
          </p>
          <p className="ab-sm rv" style={revealStep(2)}>
            {t("small")}
          </p>
          <p className="ab-motto rv" style={revealStep(3)}>
            {t("motto")}
          </p>
        </div>
        <div className="ab-fan">
          <div className="ab-fan-g">
            {listStoryPhotos().map((photo) => (
              <figure key={photo.src}>
                <Image src={photo.src} alt="" fill sizes={photo.sizes} className="object-cover" />
                <figcaption>{t(photo.caption)}</figcaption>
              </figure>
            ))}
          </div>
          <LoopToggle className="end-0 bottom-0" />
        </div>
      </div>
      <NextDune ground="ivory" />
    </section>
  );
}

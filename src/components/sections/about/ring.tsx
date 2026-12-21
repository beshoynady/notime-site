/**
 * The 3D ring: the six specialties as cards turning slowly round one team (the NO at the centre).
 * Each card leads to its specialty. The ring holds still while hovered or while a card has keyboard
 * focus, and turns a focused card to the front (RingStage); its pause button stops it for good
 * (D244). Each card's back is a dimmed mirror of its front, hidden from screen readers.
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { listSpecialties, specialtyHref } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { revealStep } from "@/lib/reveal";
import { NextDune } from "@/components/ui/dune-edge";
import { LoopToggle } from "@/components/ui/loop-toggle";
import { NoMark } from "./logo-mark";
import { RingStage } from "./ring-stage";

/** A card's face: the photo, then the name and its one line. The front card stands forward in 3D, so
 * its photo shows wider than the card (about 317px on desktop, 176px on phones): `sizes` asks for that. */
function Face({ image, name, line }: { image: string; name: string; line: string }) {
  return (
    <>
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 320px, 180px" className="object-cover" />
      <span className="ab-card-tx">
        <b>{name}</b>
        <span>{line}</span>
      </span>
    </>
  );
}

export function AboutRing() {
  const t = useTranslations("aboutPage.ring");
  const locale = useLocale() as Locale;
  const specialties = listSpecialties();
  return (
    <section className="ab-sec ab-ring" data-reveal data-loop aria-labelledby="ring-title">
      <div className="ab-box">
        <h2 id="ring-title" className="ab-h2 rv">
          {t("title")}
        </h2>
        <p className="ab-lead rv" style={revealStep(1)}>
          {t("lead")}
        </p>
        <RingStage>
          <div className="ab-ring-r">
            <ul className="ab-cards">
              {specialties.map((sp, i) => {
                const face = <Face image={sp.menuImage} name={sp.name[locale]} line={sp.line[locale]} />;
                return (
                  <li key={sp.slug} className="ab-card" style={{ "--a": `${(360 / specialties.length) * i}deg` } as CSSProperties}>
                    <Link href={specialtyHref(sp.slug)}>
                      <span className="ab-cf">{face}</span>
                      <span className="ab-cb" aria-hidden="true">
                        <span className="ab-mi">{face}</span>
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
            <div className="ab-core" aria-hidden="true">
              <NoMark fill="var(--color-espresso)" />
              <span>{t("core")}</span>
            </div>
          </div>
        </RingStage>
        <p className="ab-hint">{t("hint")}</p>
        {/* Outside the stage, so the button's own hover and focus never hold the ring still. */}
        <LoopToggle className="ab-loop-btn" />
      </div>
      <NextDune ground="ivory" />
    </section>
  );
}

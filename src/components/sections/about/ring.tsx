/**
 * The 3D ring: the six specialties as cards turning slowly round one team (the NO at the centre).
 * Each card leads to its specialty. The ring holds still while hovered or while a card has keyboard
 * focus; each card's back is a dimmed mirror of its front, hidden from screen readers.
 */
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import type { CSSProperties } from "react";
import { listSpecialties, specialtyHref } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { revealDelay } from "@/lib/reveal";
import { NextDune } from "@/components/ui/dune-edge";
import { NoMark } from "./no-mark";

/** A card's face: the photo, then the name and its one line. */
function Face({ image, name, line }: { image: string; name: string; line: string }) {
  return (
    <>
      <Image src={image} alt="" fill sizes="(min-width: 1024px) 250px, 150px" className="object-cover" />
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
        <p className="ab-lead rv" style={revealDelay(0.09)}>
          {t("lead")}
        </p>
        <div className="ab-stage">
          <div className="ab-ring-r">
            <ul className="ab-cards">
              {specialties.map((sp, i) => (
                <li key={sp.slug} className="ab-card" style={{ "--a": `${(360 / specialties.length) * i}deg` } as CSSProperties}>
                  <Link href={specialtyHref(sp.slug)}>
                    <span className="ab-cf">
                      <Face image={sp.menuImage} name={sp.name[locale]} line={sp.line[locale]} />
                    </span>
                    <span className="ab-cb" aria-hidden="true">
                      <span className="ab-mi">
                        <Face image={sp.menuImage} name={sp.name[locale]} line={sp.line[locale]} />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="ab-core" aria-hidden="true">
              <NoMark fill="var(--color-espresso)" />
              <span>{t("core")}</span>
            </div>
          </div>
        </div>
        <p className="ab-hint">{t("hint")}</p>
      </div>
      <NextDune ground="ivory" />
    </section>
  );
}

"use client";

/**
 * The desktop mega menu's panel (D193, D303): the six specialties as picture panels, each with its
 * line, its services and a link to its page. Hover or focus opens a panel; the first is open at the
 * start. The open panel shows its picture whole on the end side and its text on the start side; the
 * closed ones show the picture's subject with their name below it. The whole menu stays inside the
 * screen. The header owns the open state; Products is left out (D217).
 */
import "./mega-menu.css";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { DuneEdge } from "@/components/ui/dune-edge";
import { listSpecialties, serviceCount, specialtyHref } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";

export function MegaMenu({ id, primed, onNavigate, onMouseEnter }: { id: string; primed: boolean; onNavigate: () => void; onMouseEnter: () => void }) {
  const t = useTranslations("megaMenu");
  const locale = useLocale() as Locale;
  const specialties = listSpecialties();
  const [active, setActive] = useState(specialties[0].slug);

  return (
    <div className="mega" id={id} onMouseEnter={onMouseEnter}>
      <div className="container-site mega-box">
        <div className="mega-head">
          <div className="flex flex-wrap items-baseline gap-x-4">
            <b className="text-xl leading-[1.3] font-semibold">{t("heading")}</b>
            <p className="m-0 text-[15px] text-espresso/72">{t("intro")}</p>
          </div>
          {/* TODO: replace placeholder: the prototype leaves this link empty and there is no all-services page; it points at the Home specialties for now (OPEN_QUESTIONS). */}
          <Link href="/#specialties" onClick={onNavigate} className="mega-go inline-flex min-h-11 items-center gap-2.5 border-b border-cocoa/40 text-[15px] hover:text-cocoa">
            {t("allServices", { count: serviceCount() })} <ArrowIcon size={16} />
          </Link>
        </div>
        <div className="mega-row">
          {specialties.map((sp, i) => (
            <div
              key={sp.slug}
              className="mega-panel"
              style={{ "--i": i } as React.CSSProperties}
              data-active={sp.slug === active || undefined}
              onMouseEnter={() => setActive(sp.slug)}
              onFocus={() => setActive(sp.slug)}
            >
              {/* The photos load once the pointer or focus reaches the header, so other visits never pay for them. */}
              <div className="mega-pic">
                {primed && <Image src={sp.menuImage} alt="" fill sizes="(min-width: 1440px) 420px, 30vw" loading="eager" className="mega-photo object-cover" />}
              </div>
              <span className="mega-name" aria-hidden="true">
                {sp.name[locale]}
              </span>
              <div className="mega-detail">
                <h3 className="m-0 text-[23px] leading-[1.25] font-bold">{sp.name[locale]}</h3>
                <p className="mega-line mt-1 mb-0 text-sm leading-[1.55] text-espresso/80">{sp.line[locale]}</p>
                <ul className="mega-services mt-1.5 mb-0 grid list-none grid-cols-2 gap-x-4 p-0">
                  {sp.services.map((service, j) => (
                    <li key={service.anchor} style={{ "--j": j } as React.CSSProperties}>
                      <Link
                        href={specialtyHref(sp.slug, service.anchor)}
                        onClick={onNavigate}
                        className="flex min-h-11 items-center border-b border-cocoa/14 text-sm leading-[1.35] transition-colors duration-300 hover:text-cocoa focus-visible:text-cocoa"
                      >
                        {service.title[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={specialtyHref(sp.slug)} onClick={onNavigate} className="mega-go inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-cocoa">
                  {t("explore")} <ArrowIcon size={16} />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
      <DuneEdge shape="hang" className="top-full h-10 text-ivory" />
    </div>
  );
}

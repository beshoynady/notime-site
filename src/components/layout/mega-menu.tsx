"use client";

/**
 * The desktop mega menu's panel (D193, D303): the six specialties as picture panels, each with its
 * line, its services and a link to its page. Hover or focus opens a panel; the first is open at the
 * start. The open panel shows its picture whole on the end side and its text on the start side; the
 * closed ones show the picture's subject with their name below it. The whole menu stays inside the
 * screen, with the dimmed page as its backdrop below it. The header owns the open state; Products is left out (D217).
 * The closed menu waits: its contents are made once the page has loaded, or as soon as the header is reached.
 */
import "./mega-menu.css";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";
import { ArrowIcon } from "@/components/ui/icons";
import { useWhenIdle } from "@/hooks/use-when-idle";
import { DuneEdge } from "@/components/ui/dune-edge";
import { listSpecialties, serviceCount, specialtyHref } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";

type MegaMenuProps = {
  id: string;
  /** Whether the pointer or focus has reached the header, so the photos may load. */
  primed: boolean;
  /** Closes the menu: a link was chosen or the backdrop was clicked. */
  onClose: () => void;
};

export function MegaMenu({ id, primed, onClose }: MegaMenuProps) {
  const ready = useWhenIdle("(min-width: 1024px)");
  return (
    <div className="mega" id={id}>
      {(ready || primed) && <MegaSheet primed={primed} onClose={onClose} />}
      {/* The page under the menu, dimmed and blurred from the sheet's bottom edge down. */}
      <div className="mega-backdrop" aria-hidden="true" onClick={onClose} />
    </div>
  );
}

/** The menu itself: its heading and the six panels. */
function MegaSheet({ primed, onClose }: Omit<MegaMenuProps, "id">) {
  const t = useTranslations("megaMenu");
  const locale = useLocale() as Locale;
  const specialties = listSpecialties();
  const [active, setActive] = useState(specialties[0].slug);

  return (
    <div className="mega-sheet">
      <div className="container-site mega-box">
        <div className="mega-head">
          <div className="flex flex-wrap items-baseline gap-x-4">
            <b className="text-xl leading-[1.3] font-semibold">{t("heading")}</b>
            <p className="m-0 text-[15px] text-espresso/72">{t("intro")}</p>
          </div>
          {/* TODO: replace placeholder: the prototype leaves this link empty and there is no all-services page; it points at the Home specialties for now (OPEN_QUESTIONS). */}
          <Link href="/#specialties" onClick={onClose} className="mega-go inline-flex min-h-11 items-center gap-2.5 border-b border-cocoa/40 text-[15px] hover:text-cocoa">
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
                <p className="mega-line mt-2 mb-0 text-[15px] leading-[1.6] text-espresso/80">{sp.line[locale]}</p>
                <ul className="mega-services mt-4 mb-0 grid list-none grid-cols-2 gap-x-4 p-0">
                  {sp.services.map((service, j) => (
                    <li key={service.anchor} style={{ "--j": j } as React.CSSProperties}>
                      <Link
                        href={specialtyHref(sp.slug, service.anchor)}
                        onClick={onClose}
                        className="flex min-h-11 items-center border-b border-cocoa/14 py-1.5 text-[15px] leading-[1.4] transition-colors duration-300 hover:text-cocoa focus-visible:text-cocoa"
                      >
                        {service.title[locale]}
                      </Link>
                    </li>
                  ))}
                </ul>
                <Link href={specialtyHref(sp.slug)} onClick={onClose} className="mega-go mt-3 inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-cocoa">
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

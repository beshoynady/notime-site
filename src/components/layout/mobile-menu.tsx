"use client";

/**
 * The phone menu (D193): the six specialties as rows that open to show their services, then Work,
 * About and Contact, the quote and WhatsApp buttons, and the language switch. It is a modal
 * dialog: focus stays inside, Esc closes it, and focus returns to the menu button. The closed menu
 * waits: its contents are made once the page has loaded, or as soon as it is opened.
 */
import "./mobile-menu.css";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useRef, useState, type CSSProperties } from "react";
import { buttonClass } from "@/components/ui/button-link";
import { ArrowIcon, CloseIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { companyLinks } from "@/config/nav";
import { listSpecialties, specialtyHref, type SpecialtySlug } from "@/content/specialties";
import { useDialog } from "@/hooks/use-dialog";
import { useWhenIdle } from "@/hooks/use-when-idle";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { LangSwitch } from "./lang-switch";
import { useWhatsApp } from "./whatsapp-sheet";

/** Stagger order of a row as it rises in. */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

export function MobileMenu({ id, open, originX, onClose }: { id: string; open: boolean; originX: number; onClose: () => void }) {
  const t = useTranslations("mobileMenu");
  const panel = useRef<HTMLDivElement>(null);
  const ready = useWhenIdle("(max-width: 1023.98px)");
  // The closed panel still counts as on screen, so its photos wait for the first open.
  const [seen, setSeen] = useState(false);
  if (open && !seen) setSeen(true);
  useDialog(panel, open, onClose);

  return (
    <div
      ref={panel}
      id={id}
      className="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t("label")}
      data-open={open || undefined}
      style={{ "--cx": `${originX}px` } as CSSProperties}
    >
      {(ready || seen) && <MenuContents photos={seen} onClose={onClose} />}
    </div>
  );
}

/** What the menu holds: its own bar, the specialties, the company links and the buttons. */
function MenuContents({ photos, onClose }: { photos: boolean; onClose: () => void }) {
  const t = useTranslations();
  const locale = useLocale() as Locale;
  const openWhatsApp = useWhatsApp();
  const specialties = listSpecialties();
  const [expanded, setExpanded] = useState<SpecialtySlug | null>(specialties[0].slug);

  return (
    <>
      <div className="flex h-[68px] items-center justify-between border-b border-cocoa/14 px-5">
        <Link href="/" onClick={onClose} aria-label={t("header.home")} className="leading-none">
          <Logo width={116} alt="NO TIME Creative House" />
        </Link>
        <div className="flex items-center gap-2">
          <LangSwitch className="border-cocoa/35" />
          <button type="button" onClick={onClose} aria-label={t("mobileMenu.close")} className="flex size-11 items-center justify-center rounded-lg text-espresso">
            <CloseIcon size={22} />
          </button>
        </div>
      </div>

      <div className="px-5 pt-[22px] pb-7">
        {/* The board's taupe reads 2.3:1 here; 65% Cocoa is the least that reaches AA, 4.5:1 (D247). */}
        <p className="mobile-menu-item mt-0 mb-1.5 text-sm text-[color-mix(in_srgb,var(--color-cocoa)_65%,var(--color-taupe))]" style={order(0)}>
          {t("mobileMenu.services")}
        </p>
        {specialties.map((sp, i) => {
          const isOpen = expanded === sp.slug;
          return (
            <div key={sp.slug} className="mobile-menu-item border-b border-cocoa/14" style={order(i + 1)} data-expanded={isOpen || undefined}>
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`mobile-menu-${sp.slug}`}
                onClick={() => setExpanded(isOpen ? null : sp.slug)}
                className="grid min-h-[72px] w-full cursor-pointer grid-cols-[52px_1fr_24px] items-center gap-3.5 border-0 bg-transparent py-2.5 text-start"
              >
                {photos ? (
                  <Image src={sp.menuImage} alt="" width={52} height={52} className="size-[52px] rounded-[10px] object-cover saturate-90" />
                ) : (
                  <span className="size-[52px]" />
                )}
                <b className="text-lg leading-[1.35] font-semibold">{sp.name[locale]}</b>
                <span className="mobile-menu-plus" aria-hidden="true" />
              </button>
              {/* A closed drawer is inert, so its hidden links take no focus and aren't read out. */}
              <div className="mobile-menu-drawer" id={`mobile-menu-${sp.slug}`} inert={!isOpen}>
                <div>
                  <p className="mt-0 mb-1.5 text-[15px] leading-[1.6] text-espresso/78">{sp.line[locale]}</p>
                  <ul className="m-0 list-none p-0">
                    {sp.services.map((service, j) => (
                      <li key={service.anchor} style={{ "--j": j } as CSSProperties}>
                        <Link href={specialtyHref(sp.slug, service.anchor)} onClick={onClose} className="flex min-h-11 items-center gap-2.5 border-t border-cocoa/8 text-base">
                          {service.title[locale]}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  <Link href={specialtyHref(sp.slug)} onClick={onClose} className="mt-1 mb-3.5 inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-cocoa">
                    {t("megaMenu.explore")} <ArrowIcon size={16} />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}

        <ul className="mt-[22px] mb-0 grid list-none gap-0.5 p-0">
          {companyLinks.map((link, i) => (
            <li key={link.href} className="mobile-menu-item" style={order(specialties.length + 1 + i)}>
              <Link href={link.href} onClick={onClose} className="flex min-h-[52px] items-center text-[22px] font-semibold">
                {t(`nav.${link.key}`)}
              </Link>
            </li>
          ))}
        </ul>

        <div className="mobile-menu-item mt-6 grid gap-2.5" style={order(specialties.length + 1 + companyLinks.length)}>
          <Link href="/contact" onClick={onClose} className={buttonClass("solid", "lg", "w-full font-medium")}>
            {t("header.quote")}
          </Link>
          <button
            type="button"
            onClick={() => {
              // One dialog at a time: the menu closes, then the sheet opens.
              onClose();
              openWhatsApp();
            }}
            aria-haspopup="dialog"
            className={buttonClass("outline", "lg", "w-full border-cocoa/45 font-medium hover:bg-transparent hover:text-espresso")}
          >
            <WhatsAppIcon />
            {t("mobileMenu.whatsapp")}
          </button>
        </div>
      </div>
    </>
  );
}

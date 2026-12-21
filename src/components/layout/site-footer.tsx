/**
 * The one footer on every page (D210), on the champagne ground with a dune edge on top: the brand
 * column with the quote and WhatsApp buttons, the six specialties (the current one marked), the
 * company links (no Products, D217), contact with Instagram and Facebook (D218), then ©, legal,
 * the language link and back to top.
 */
import { useLocale, useTranslations } from "next-intl";
import { ButtonLink, buttonClass } from "@/components/ui/button-link";
import { DuneEdge } from "@/components/ui/dune-edge";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Logo } from "@/components/ui/logo";
import { contact } from "@/config/contact";
import { companyLinks } from "@/config/nav";
import { site } from "@/config/site";
import { listSpecialties, specialtyHref } from "@/content/specialties";
import { Link } from "@/i18n/navigation";
import type { Locale } from "@/lib/locale";
import { BackToTop, OtherLanguageLink } from "./footer-parts";
import { NavLink } from "./nav-link";
import { WhatsAppButton } from "./whatsapp-sheet";

/** Footer link with the prototype's underline that draws in on hover and marks the current page. */
const linkClass = "link-underline aria-[current=page]:font-semibold";
const heading = "mt-0 mb-3.5 text-sm font-semibold text-cocoa";
const social =
  "grid size-11 place-items-center rounded-full border border-espresso/30 transition-[background-color,color,border-color,translate] duration-300 ease-out hover:-translate-y-0.5 hover:border-espresso hover:bg-espresso hover:text-ivory motion-reduce:transition-none";

/** The inbox split at the @, so the address can wrap only there. */
const [mailbox, domain] = contact.email.split("@");

export function SiteFooter() {
  const t = useTranslations("footer");
  const tHeader = useTranslations("header");
  const tNav = useTranslations("nav");
  const tSheet = useTranslations("waSheet");
  const locale = useLocale() as Locale;

  return (
    <footer className="relative z-[4] bg-champagne text-[15px] leading-[normal] text-espresso">
      <DuneEdge className="-top-[23px] h-6 text-champagne lg:-top-[39px] lg:h-10" />
      <div className="container-site grid grid-cols-2 gap-x-5 gap-y-[34px] pt-10 lg:grid-cols-[1.3fr_1.9fr_.7fr_1.1fr] lg:gap-10">
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" aria-label={tHeader("home")} className="inline-block">
            <span className="lg:hidden">
              <Logo width={132} alt="NO TIME" />
            </span>
            <span className="hidden lg:block">
              <Logo width={150} alt="NO TIME" />
            </span>
          </Link>
          <p className="mt-3.5 mb-0 max-w-[30ch] leading-[1.7] text-cocoa">{t("line")}</p>
          <div className="mt-[22px] grid grid-cols-2 gap-2.5 lg:flex lg:flex-wrap">
            <ButtonLink href="/contact" size="sm">
              {tHeader("quote")}
            </ButtonLink>
            <WhatsAppButton className={buttonClass("outline", "sm")}>
              <WhatsAppIcon />
              <span>{tSheet("short")}</span>
            </WhatsAppButton>
          </div>
        </div>

        <nav aria-label={t("specialties")} className="col-span-2 lg:col-span-1">
          <h3 className={heading}>{t("specialties")}</h3>
          <ul className="m-0 grid list-none grid-cols-2 gap-x-4 gap-y-2.5 p-0 lg:gap-x-7">
            {listSpecialties().map((sp) => (
              <li key={sp.slug}>
                <NavLink href={specialtyHref(sp.slug)} className={linkClass}>
                  {sp.name[locale]}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label={t("company")}>
          <h3 className={heading}>{t("company")}</h3>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            {companyLinks.map((link) => (
              <li key={link.href}>
                <NavLink href={link.href} className={linkClass}>
                  {tNav(link.key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h3 className={heading}>{t("contact")}</h3>
          <ul className="m-0 grid list-none gap-2.5 p-0">
            <li>
              {/* A narrow column may break the address only before the @, never inside it (D257). */}
              <a href={`mailto:${contact.email}`} className={`${linkClass} lat`} dir="ltr">
                {mailbox}
                <wbr />@{domain}
              </a>
            </li>
            <li>
              <WhatsAppButton className={`${linkClass} cursor-pointer text-start`}>{t("whatsapp")}</WhatsAppButton>
            </li>
            <li>
              <span>{t("address")}</span>
            </li>
            <li className="mt-1 flex gap-2.5">
              <a href={contact.instagram} target="_blank" rel="noopener" aria-label={t("instagram")} className={social}>
                <InstagramIcon />
              </a>
              <a href={contact.facebook} target="_blank" rel="noopener" aria-label={t("facebook")} className={social}>
                <FacebookIcon />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-site mt-[30px] flex flex-col items-start gap-1.5 border-t border-espresso/16 pt-[18px] pb-[104px] text-sm text-cocoa lg:mt-8 lg:min-h-[60px] lg:flex-row lg:items-center lg:justify-between lg:gap-6 lg:py-0">
        <span className="lat" dir="ltr">
          {t("rights", { year: site.copyrightYear })}
        </span>
        <span className="flex items-center gap-[18px] lg:gap-[22px]">
          {/* TODO: replace placeholder: the legal pages come in a later phase. */}
          <Link href="/privacy" className="inline-flex min-h-11 items-center lg:min-h-0">
            {t("privacy")}
          </Link>
          <Link href="/terms" className="inline-flex min-h-11 items-center lg:min-h-0">
            {t("terms")}
          </Link>
        </span>
        <span className="flex items-center gap-[18px] lg:gap-[22px]">
          <OtherLanguageLink label={t("otherLanguage")} className="inline-flex min-h-11 items-center" />
          <BackToTop label={t("backToTop")} />
        </span>
      </div>
    </footer>
  );
}

"use client";

/**
 * The fixed bar at the bottom of the screen on phones (D210): the quote button and a round
 * WhatsApp button. Every page has it except /contact, which is the quote page itself. On a
 * specialty page the quote button chooses that specialty (D222).
 */
import { useTranslations } from "next-intl";
import { ButtonLink } from "@/components/ui/button-link";
import { WhatsAppIcon } from "@/components/ui/icons";
import { getSpecialty } from "@/content/specialties";
import { quoteHref } from "@/content/specialty-pages";
import { usePathname } from "@/i18n/navigation";
import { specialtyFromPath } from "@/lib/locale";
import { WhatsAppButton } from "./whatsapp-sheet";

export function BottomBar() {
  const t = useTranslations();
  const pathname = usePathname();
  if (pathname === "/contact") return null;
  const specialty = getSpecialty(specialtyFromPath(pathname) ?? "");
  return (
    <aside
      aria-label={t("bottomBar.label")}
      className="fixed inset-x-0 bottom-0 z-45 grid grid-cols-[1fr_56px] gap-2.5 border-t border-espresso/12 bg-ivory/96 px-4 pt-3 pb-[max(12px,env(safe-area-inset-bottom))] shadow-[0_-10px_24px_-16px_rgb(46_32_23/0.4)] lg:hidden"
    >
      <ButtonLink href={specialty ? quoteHref(specialty.slug) : "/contact"} size="lg">
        {t("header.quote")}
      </ButtonLink>
      <WhatsAppButton label={t("waSheet.short")} className="flex cursor-pointer items-center justify-center rounded-full bg-espresso text-ivory">
        <WhatsAppIcon />
      </WhatsAppButton>
    </aside>
  );
}

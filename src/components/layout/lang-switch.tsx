"use client";

/**
 * The EN | ع switch. The current language is a highlighted label; the other is a link to the
 * same page in that language.
 */
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { Locale } from "@/lib/locale";

const cell = "flex items-center";
const sizes = {
  /** Desktop header: 4px corners, 10px × 14px cells. */
  desktop: { box: "rounded-btn", cell: "px-3.5 py-2.5" },
  /** Phone header and mobile menu: 6px corners, 40px-high cells. */
  mobile: { box: "rounded-md", cell: "min-h-10 px-3" },
};

export function LangSwitch({ size, className }: { size: keyof typeof sizes; className?: string }) {
  const locale = useLocale() as Locale;
  const t = useTranslations("langToggle");
  const pathname = usePathname();
  const s = sizes[size];
  const current = cn(cell, s.cell, "bg-espresso text-ivory");
  const other = cn(cell, s.cell, "transition-colors hover:bg-espresso/7");

  return (
    <div role="group" aria-label={t("label")} className={cn("flex overflow-hidden border border-espresso/25 text-sm", s.box, className)}>
      {locale === "en" ? (
        <span className={cn(current, "lat")} aria-current="true">
          {t("en")}
        </span>
      ) : (
        <Link href={pathname} locale="en" lang="en" hrefLang="en" aria-label={t("enName")} className={cn(other, "lat")}>
          {t("en")}
        </Link>
      )}
      {locale === "ar" ? (
        <span className={current} aria-current="true">
          {t("ar")}
        </span>
      ) : (
        <Link href={pathname} locale="ar" lang="ar" hrefLang="ar" aria-label={t("arName")} className={other}>
          {t("ar")}
        </Link>
      )}
    </div>
  );
}

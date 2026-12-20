"use client";

/**
 * The EN | ع switch. The current language is a highlighted label; the other is a link to the
 * same page in that language.
 */
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { locales, type Locale } from "@/lib/locale";

const sizes = {
  /** Desktop header: 4px corners, 10px × 14px cells. */
  desktop: { box: "rounded-btn", cell: "px-3.5 py-2.5" },
  /** Phone header and mobile menu: 6px corners, 40px-high cells. */
  mobile: { box: "rounded-md", cell: "min-h-10 px-3" },
};

export function LangSwitch({ size, className }: { size: keyof typeof sizes; className?: string }) {
  const current = useLocale() as Locale;
  const t = useTranslations("langToggle");
  const pathname = usePathname();
  const s = sizes[size];

  return (
    <div role="group" aria-label={t("label")} className={cn("flex overflow-hidden border border-espresso/25 text-sm", s.box, className)}>
      {locales.map((locale) => {
        // "EN" is set in Montserrat on Arabic pages too.
        const cell = cn("flex items-center", s.cell, locale === "en" && "lat");
        return locale === current ? (
          <span key={locale} className={cn(cell, "bg-espresso text-ivory")} aria-current="true">
            {t(locale)}
          </span>
        ) : (
          <Link
            key={locale}
            href={pathname}
            locale={locale}
            lang={locale}
            hrefLang={locale}
            aria-label={`${t(locale)} (${t(`${locale}Name`)})`}
            className={cn(cell, "transition-colors hover:bg-espresso/7 focus-visible:-outline-offset-2")}
          >
            {t(locale)}
          </Link>
        );
      })}
    </div>
  );
}

"use client";

/**
 * The language controls. `LangSwitch` is the EN | ع pair of the phone header and the phone menu:
 * the current language is a highlighted label, the other a link. `LangLink` is the desktop
 * header's single link to the other language («العربية» on English pages, "EN" on Arabic ones).
 */
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { locales, type Locale } from "@/lib/locale";

/** The EN | ع pair: 6px corners, 40px-high cells. */
export function LangSwitch({ className }: { className?: string }) {
  const current = useLocale() as Locale;
  const t = useTranslations("langToggle");
  const pathname = usePathname();

  return (
    <div role="group" aria-label={t("label")} className={cn("flex overflow-hidden rounded-md border border-espresso/25 text-sm", className)}>
      {locales.map((locale) => {
        // "EN" is set in Montserrat on Arabic pages too.
        const cell = cn("flex min-h-10 items-center px-3", locale === "en" && "lat");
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

/** One text link to the same page in the other language, named in that language. */
export function LangLink({ className }: { className?: string }) {
  const current = useLocale() as Locale;
  const t = useTranslations("langToggle");
  const pathname = usePathname();
  const other = locales.find((locale) => locale !== current) as Locale;
  // English pages show the Arabic name; Arabic pages show "EN", named in full for screen readers.
  const label = other === "ar" ? t("arName") : t("en");

  return (
    <Link
      href={pathname}
      locale={other}
      lang={other}
      hrefLang={other}
      aria-label={other === "en" ? `${label} (${t("enName")})` : undefined}
      className={cn("flex min-h-11 items-center px-2 text-[15px] underline-offset-[6px] transition-colors hover:text-cocoa hover:underline", other === "en" && "lat", className)}
    >
      {label}
    </Link>
  );
}

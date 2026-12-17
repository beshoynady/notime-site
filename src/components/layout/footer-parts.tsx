"use client";

/** The footer's small interactive pieces; the footer itself renders on the server. */
import { useLocale, useTranslations } from "next-intl";
import { useSmoothScroll } from "@/components/motion/smooth-scroll";
import { ArrowUpIcon } from "@/components/ui/icons";
import { Link, usePathname } from "@/i18n/navigation";
import { otherLocale, type Locale } from "@/lib/locale";

/** "العربية" / "English": the same page in the other language. */
export function OtherLanguageLink({ className }: { className?: string }) {
  const locale = useLocale() as Locale;
  const other = otherLocale(locale);
  const t = useTranslations("footer");
  return (
    <Link href={usePathname()} locale={other} lang={other} dir={other === "ar" ? "rtl" : "ltr"} hrefLang={other} className={className}>
      {t("otherLanguage")}
    </Link>
  );
}

/** "Back to top": glides up (jumps under reduced motion). */
export function BackToTop({ label }: { label: string }) {
  const scroll = useSmoothScroll();
  return (
    <button type="button" onClick={() => scroll.scrollTo(0)} className="group inline-flex min-h-11 cursor-pointer items-center gap-1.5">
      {label}
      <ArrowUpIcon className="transition-transform duration-400 ease-out group-hover:-translate-y-[3px] motion-reduce:transition-none" />
    </button>
  );
}

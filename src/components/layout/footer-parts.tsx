"use client";

/** The footer's small interactive pieces; the footer itself renders on the server. */
import { useLocale } from "next-intl";
import { useSmoothScroll } from "@/components/motion/smooth-scroll";
import { ArrowUpIcon } from "@/components/ui/icons";
import { Link, usePathname } from "@/i18n/navigation";
import { localeDir, otherLocale, type Locale } from "@/lib/locale";

/** "العربية" / "English": the same page in the other language. */
export function OtherLanguageLink({ label, className }: { label: string; className?: string }) {
  const other = otherLocale(useLocale() as Locale);
  return (
    <Link href={usePathname()} locale={other} lang={other} dir={localeDir(other)} hrefLang={other} className={className}>
      {label}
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

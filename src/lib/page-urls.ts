import type { Metadata } from "next";
import { site } from "@/config/site";
import { locales, type Locale } from "@/lib/locale";

/** A page's full address in one language; `path` is without the locale ("/about", or "/" for Home). */
export function pageUrl(locale: string, path: string): string {
  return `${site.url}/${locale}${path === "/" ? "" : path}`;
}

/** The page's address in each language, for `hreflang`. */
export function pageLanguages(path: string): Record<Locale, string> {
  return Object.fromEntries(locales.map((locale) => [locale, pageUrl(locale, path)])) as Record<Locale, string>;
}

/** What tells search engines a page's own address and its translations; every page's metadata has it. */
export function pageAlternates(locale: string, path: string): NonNullable<Metadata["alternates"]> {
  return { canonical: pageUrl(locale, path), languages: pageLanguages(path) };
}

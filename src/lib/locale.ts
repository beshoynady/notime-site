/** Small helpers for the two locales. Kept free of next-intl so they can be unit-tested. */

export const locales = ["en", "ar"] as const;
export type Locale = (typeof locales)[number];

/** The reading direction of a locale: Arabic reads right to left. */
export function localeDir(locale: Locale): "rtl" | "ltr" {
  return locale === "ar" ? "rtl" : "ltr";
}

/** The locale the language switch leads to. */
export function otherLocale(locale: Locale): Locale {
  return locale === "ar" ? "en" : "ar";
}

/** The specialty slug in a path like `/services/<slug>` (without the locale), or null on any other page. */
export function specialtyFromPath(pathname: string): string | null {
  const match = /^\/services\/([^/]+)\/?$/.exec(pathname);
  return match ? match[1] : null;
}

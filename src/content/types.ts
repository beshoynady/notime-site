import type { Locale } from "@/lib/locale";

/** A value written once per locale, the shape a CMS field would have. */
export type Localized<T> = Record<Locale, T>;

/** Shorthand for a string written in both languages. */
export const l = (en: string, ar: string): Localized<string> => ({ en, ar });

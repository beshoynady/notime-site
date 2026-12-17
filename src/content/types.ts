import type { Locale } from "@/lib/locale";

/** A value written once per locale, the shape a CMS field would have. */
export type Localized<T> = Record<Locale, T>;

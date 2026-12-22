import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";
import { locale as rootLocale } from "next/root-params";
import type { Locale } from "@/lib/locale";
import { routing } from "./routing";

/** Each locale's messages (its folder's files, joined by its index), loaded only when asked for. */
const loadMessages = {
  en: () => import("@/messages/en"),
  ar: () => import("@/messages/ar"),
} satisfies Record<Locale, () => Promise<unknown>>;

/**
 * Loads the messages for the current locale. The locale comes from the `[locale]` root param,
 * which keeps every page static (no request headers are read).
 */
export default getRequestConfig(async ({ locale }) => {
  const requested = locale ?? (await rootLocale());
  const current = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  return { locale: current, messages: (await loadMessages[current]()).default };
});

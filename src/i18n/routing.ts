import { defineRouting } from "next-intl/routing";
import { locales } from "@/lib/locale";

/** The two locales, each under its own prefix: /en (default) and /ar. */
export const routing = defineRouting({
  locales,
  defaultLocale: "en",
  localePrefix: "always",
});

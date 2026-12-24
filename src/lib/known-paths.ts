import { companyLinks } from "@/config/nav";
import { listSpecialties, specialtyHref } from "@/content/specialties";

/** Where the proxy sends an address with no page: each language's 404 page. */
export const NOT_FOUND_PATH = "/404";

/** The legal pages, linked from the footer and from each other. */
export const legalPaths = ["/privacy", "/terms", "/cookies"] as const;

/** Every page's path, without the locale. The proxy and the sitemap read it. */
export const knownPaths: readonly string[] = ["/", ...companyLinks.map((link) => link.href), ...listSpecialties().map((sp) => specialtyHref(sp.slug)), ...legalPaths];

/** Whether a path with its locale ("/ar/about") is a page of the site. A closing slash doesn't count. */
export function isKnownPath(pathname: string): boolean {
  const path = pathname.replace(/^\/(en|ar)(?=\/|$)/, "").replace(/\/$/, "") || "/";
  return knownPaths.includes(path);
}

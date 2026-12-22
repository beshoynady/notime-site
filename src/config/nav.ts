/** The company pages, in the order the header, the phone menu and the footer list them (no Products, D217). */
export const companyLinks = [
  { href: "/work", key: "work" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

/**
 * The header nav item for a path without the locale: 0 is Services (any `/services/…` page), then
 * the company links in order. Null on a page the nav doesn't list, such as Home.
 */
export function currentNavItem(pathname: string): number | null {
  if (pathname === "/services" || pathname.startsWith("/services/")) return 0;
  const i = companyLinks.findIndex((link) => link.href === pathname);
  return i < 0 ? null : i + 1;
}

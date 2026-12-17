"use client";

/** A locale-aware link that marks itself `aria-current="page"` when it points at the page you are on. */
import type { ComponentProps } from "react";
import { Link, usePathname } from "@/i18n/navigation";

export function NavLink({ href, ...rest }: ComponentProps<typeof Link> & { href: string }) {
  const here = usePathname() === href;
  return <Link href={href} aria-current={here ? "page" : undefined} {...rest} />;
}

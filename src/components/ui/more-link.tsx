/**
 * The underlined text link with a forward arrow ("Get to know us", "See all our work"). The
 * arrow nudges forward on hover. Sizes follow the prototype: 16px on phones, 15px on desktop.
 */
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { ArrowIcon } from "./icons";

export function MoreLink({ className, children, ...rest }: ComponentProps<typeof Link>) {
  return (
    <Link
      className={cn(
        "group inline-flex min-h-11 items-center gap-2.5 border-b border-espresso/35 text-base font-medium md:gap-2 md:border-current md:text-[15px]",
        className,
      )}
      {...rest}
    >
      {children}
      <ArrowIcon size={16} className="flex-none transition-transform duration-500 ease-out group-hover:translate-x-1 motion-reduce:transition-none rtl:group-hover:-translate-x-1" />
    </Link>
  );
}

/**
 * The site's buttons and button-like links, in the prototype's sizes.
 * - `solid`: espresso ground, ivory text. `outline`: a thin espresso line that fills on hover.
 * - `sm` (46px, footer), `md` (48px, page buttons), `lg` (52px, phone bar and menu), `header` (the header's 48px round quote button).
 */
import type { ComponentProps } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

type Variant = "solid" | "outline";
type Size = "sm" | "md" | "lg" | "header";

const base =
  "inline-flex cursor-pointer items-center justify-center gap-2 whitespace-nowrap transition-[background-color,color,translate] duration-300 ease-out motion-reduce:transition-none";

const variants: Record<Variant, string> = {
  solid: "bg-espresso text-ivory",
  outline: "border border-espresso/45 bg-transparent text-espresso hover:bg-espresso hover:text-ivory",
};

const sizes: Record<Size, string> = {
  sm: "min-h-[46px] rounded-full px-[18px] text-[15px] font-semibold hover:-translate-y-0.5",
  md: "min-h-12 rounded-full px-[26px] text-[15px] font-medium",
  lg: "min-h-[52px] rounded-full px-5 text-base font-semibold",
  header: "min-h-12 rounded-full px-6 text-sm",
};

/** Builds the class list for a button of the given look; exported for the rare raw element. */
export function buttonClass(variant: Variant = "solid", size: Size = "md", className?: string) {
  return cn(base, variants[variant], sizes[size], className);
}

type ButtonLinkProps = ComponentProps<typeof Link> & { variant?: Variant; size?: Size };

/** A locale-aware link that looks like a button. */
export function ButtonLink({ variant, size, className, ...rest }: ButtonLinkProps) {
  return <Link className={buttonClass(variant, size, className)} {...rest} />;
}

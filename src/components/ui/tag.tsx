/** A small pill label: «مثال» / "Example", «من عملنا», «رقم مؤقت» / "Temporary number". */
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex min-h-6 items-center rounded-full bg-taupe/35 px-2.5 text-tag font-medium text-espresso", className)}>
      {children}
    </span>
  );
}

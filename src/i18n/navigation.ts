import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";

/** Locale-aware Link and pathname. Use these instead of next/link; add more helpers here when a page needs them. */
export const { Link, usePathname } = createNavigation(routing);

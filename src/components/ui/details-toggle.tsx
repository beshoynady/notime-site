/**
 * A small «التفاصيل» / "Details" button that opens a service's points over its card
 * (`specialty-layouts.md`). It is a native disclosure, so the points stay in the page for search
 * engines and the browser's find, and it works with the keyboard and without script. It wears the
 * site's small outline button.
 */
import type { ReactNode } from "react";
import { buttonClass } from "./button-link";

export function DetailsToggle({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="stg-more">
      <summary className={buttonClass("outline", "sm")}>{label}</summary>
      <div className="stg-more-body">{children}</div>
    </details>
  );
}

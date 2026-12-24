"use client";

/**
 * The live preview beside the brief: a WhatsApp chat with NO TIME, whose one bubble is the message
 * exactly as it will be sent (the same rows as buildQuoteMessage). An empty required row shows a
 * blank bar until it is filled; optional rows appear once filled. A changed value glows for a
 * moment. It is not a live region (D222.5): it would read the whole message on every keystroke.
 */
import { useTranslations } from "next-intl";
import { Fragment } from "react";
import { NoGlyph } from "@/components/ui/no-mark";
import { cn } from "@/lib/cn";
import type { QuoteRow } from "@/lib/quote-brief";

export function MessagePreview({ hi, rows, closing, glow }: { hi: string; rows: QuoteRow[]; closing: string | null; glow: boolean }) {
  const t = useTranslations("contactPage.brief.preview");
  const shown = rows.filter((row) => row.value || row.required);
  return (
    <aside aria-labelledby="q-preview-label">
      <p id="q-preview-label" className="q-sl">
        {t("label")}
      </p>
      <div className="q-ph">
        <div className="q-bar">
          <span className="q-av">
            <NoGlyph />
          </span>
          <div>
            <b className="lat">NO TIME</b>
            <small>{t("subtitle")}</small>
          </div>
        </div>
        <div className="q-chat">
          <div className="q-bub">
            <div className="q-msg">
              {hi}
              {"\n\n"}
              {shown.map((row, i) => (
                <Fragment key={row.key}>
                  {i > 0 && "\n"}
                  <span className="k">{row.label}:</span>{" "}
                  {row.value ? (
                    <span key={row.value} className={cn(glow && "nw")}>
                      {row.value}
                    </span>
                  ) : (
                    <span className="g" />
                  )}
                </Fragment>
              ))}
              {closing && `\n\n${closing}`}
            </div>
            <time>{t("now")}</time>
          </div>
        </div>
      </div>
    </aside>
  );
}

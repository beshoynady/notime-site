"use client";

/**
 * The sent state (D221.2, D222.3–5): the NO stamp draws itself, then "Your message is ready on
 * WhatsApp.", the copy button and "Send another request". With a number it also offers to open
 * WhatsApp again; without one it shows the «رقم مؤقت» tag and the sheet's approved note instead.
 * Its heading takes the focus when it appears, which announces it (a live region as well would
 * read it twice).
 */
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type Ref } from "react";
import { ChatIcon } from "@/components/ui/icons";
import { LOGO_TRANSFORM, NO_PATH, NO_VIEWBOX } from "@/components/ui/no-mark";
import { Tag } from "@/components/ui/tag";

/** How long "Copied" shows before the button reads "Copy the message" again. */
const COPIED_FOR_MS = 1600;

export function BriefSent({ message, href, titleRef, onAgain }: { message: string; href: string | null; titleRef: Ref<HTMLHeadingElement>; onAgain: () => void }) {
  const t = useTranslations("contactPage.brief.sent");
  const sheet = useTranslations("waSheet");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  /** Copies the exact message, and says so on the button for a moment. */
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
    } catch {
      return; // No clipboard (an old browser or a blocked permission): the label stays as it is.
    }
    setCopied(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setCopied(false), COPIED_FOR_MS);
  };

  return (
    <>
      <div className="q-stamp" aria-hidden="true">
        <svg viewBox={NO_VIEWBOX}>
          <path className="q-stamp-fill" transform={LOGO_TRANSFORM} d={NO_PATH} />
          <path className="q-stamp-line" transform={LOGO_TRANSFORM} d={NO_PATH} pathLength={1} />
        </svg>
      </div>
      <h2 ref={titleRef} className="q-ok-title" tabIndex={-1}>
        {t("title")}
      </h2>
      <p className="q-ok-text">{t("text")}</p>
      {!href && (
        <p className="q-note">
          <Tag className="me-2">{sheet("tag")}</Tag>
          {sheet("note")}
        </p>
      )}
      <div className="q-okb">
        {href && (
          <button type="button" onClick={() => window.open(href, "_blank", "noopener")}>
            <ChatIcon />
            <span>{t("open")}</span>
          </button>
        )}
        <button type="button" onClick={copy}>
          <span aria-live="polite">{copied ? t("copied") : t("copy")}</span>
        </button>
      </div>
      <button type="button" className="q-again" onClick={onAgain}>
        {t("again")}
      </button>
    </>
  );
}

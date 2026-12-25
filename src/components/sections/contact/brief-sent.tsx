"use client";

/**
 * The sent state (D221.2, D222.3–5): the NO stamp draws itself, then "Your message is ready on
 * WhatsApp.", the copy button and "Send another request". With a number it also offers to open
 * WhatsApp again; without one it shows the «رقم مؤقت» tag and the sheet's approved note instead.
 * By email (D341) it says to finish in the email app, and to paste it there when it was
 * too long for the link; the page can't know whether an app opened, so our address, the copy
 * button and WhatsApp stand below.
 * Its heading takes the focus when it appears, which announces it (a live region as well would
 * read it twice).
 */
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState, type Ref } from "react";
import { ChatIcon } from "@/components/ui/icons";
import { LOGO_TRANSFORM, NO_PATH, NO_VIEWBOX } from "@/components/ui/no-mark";
import { Tag } from "@/components/ui/tag";
import { contact } from "@/config/contact";
import { copyText } from "@/lib/copy-text";
import type { QuoteEmail } from "@/lib/quote-email";

/** How long "Copied" shows before the button reads "Copy the message" again. */
const COPIED_FOR_MS = 1600;

interface BriefSentProps {
  /** The WhatsApp message and its link. */
  message: string;
  href: string | null;
  /** The email, when it was sent that way. */
  email?: QuoteEmail;
  /** An email to paste is already on the clipboard. */
  emailCopied: boolean;
  titleRef: Ref<HTMLHeadingElement>;
  onAgain: () => void;
}

export function BriefSent({ message, href, email, emailCopied, titleRef, onAgain }: BriefSentProps) {
  const t = useTranslations("contactPage.brief.sent");
  const byEmail = useTranslations("contactPage.brief.byEmail");
  const sheet = useTranslations("waSheet");
  const [copied, setCopied] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  /** Copies the exact message, and says so on the button for a moment. */
  const copy = async () => {
    // Without a clipboard (an old browser or a blocked permission) the label stays as it is.
    if (!(await copyText(email?.text ?? message))) return;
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
        {email ? byEmail("title") : t("title")}
      </h2>
      <p className="q-ok-text">{email ? byEmail(!email.paste ? "text" : emailCopied ? "textPaste" : "textCopy") : t("text")}</p>
      {email && (
        <p className="q-ok-text">
          {byEmail("noApp")}{" "}
          <a href={email.href} className="lat" dir="ltr">
            {contact.email}
          </a>
        </p>
      )}
      {!href && !email && (
        <p className="q-note">
          <Tag className="me-2">{sheet("tag")}</Tag>
          {sheet("note")}
        </p>
      )}
      <div className="q-okb">
        {href && (
          <button type="button" onClick={() => window.open(href, "_blank", "noopener")}>
            <ChatIcon />
            <span>{email ? byEmail("whatsappInstead") : t("open")}</span>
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

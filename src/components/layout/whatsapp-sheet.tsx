"use client";

/**
 * The WhatsApp sheet (D212). Every WhatsApp button on the site opens it through `useWhatsApp()`.
 * The visitor picks a topic (the page's own specialty first) and WhatsApp opens with a one-line
 * message. While there is no number (D211), the sheet shows that message with the «رقم مؤقت» tag
 * instead, and opens nothing.
 */
import "./whatsapp-sheet.css";
import { useLocale, useTranslations } from "next-intl";
import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { ArrowIcon, CloseIcon, WhatsAppIcon } from "@/components/ui/icons";
import { Tag } from "@/components/ui/tag";
import { contact } from "@/config/contact";
import { listSpecialties } from "@/content/specialties";
import { readLeadChannel } from "@/components/layout/lead-channel-capture";
import { useDialog } from "@/hooks/use-dialog";
import { usePathname } from "@/i18n/navigation";
import { specialtyFromPath, type Locale } from "@/lib/locale";
import { orderTopics, topicMessage, waHref } from "@/lib/whatsapp";

const WhatsAppContext = createContext<() => void>(() => {});

/** Opens the WhatsApp sheet. */
export function useWhatsApp() {
  return useContext(WhatsAppContext);
}

/** Holds the sheet and lets any WhatsApp button below it open the sheet. */
export function WhatsAppProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const show = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);
  return (
    <WhatsAppContext.Provider value={show}>
      {children}
      {open && <WhatsAppSheet onClose={close} />}
    </WhatsAppContext.Provider>
  );
}

/** The sheet itself: topic list, or the message preview while the number is missing. */
function WhatsAppSheet({ onClose }: { onClose: () => void }) {
  const t = useTranslations("waSheet");
  const locale = useLocale() as Locale;
  const current = specialtyFromPath(usePathname());
  const panel = useRef<HTMLDivElement>(null);
  const [preview, setPreview] = useState<string | null>(null);
  // The sheet mounts only once it is opened, so the visit's channel can be read as it renders.
  const tChannel = useTranslations("leadChannels");
  const [channel] = useState(() => {
    const key = readLeadChannel();
    return key ? tChannel(key) : null;
  });

  const focusFirst = useCallback(() => panel.current?.querySelector<HTMLElement>("[data-current], .wa-sheet-topic"), []);
  useDialog(panel, true, onClose, { initialFocus: focusFirst });

  const labels = { about: t.raw("about"), general: t.raw("generalMessage"), source: t.raw("source") };
  const topics = [
    ...orderTopics(listSpecialties(), (s) => s.slug, current).map((s) => ({
      key: s.slug,
      label: s.name[locale],
      message: topicMessage((s.inSentence ?? s.name)[locale], labels, channel),
    })),
    { key: "general", label: t("general"), message: topicMessage(null, labels, channel) },
  ];

  /** Opens WhatsApp with the topic's message, or shows the preview while there is no number. */
  const pick = (message: string) => {
    const href = waHref(contact.whatsapp, message);
    if (href) {
      window.open(href, "_blank", "noopener");
      onClose();
    } else {
      setPreview(message);
      requestAnimationFrame(() => panel.current?.querySelector<HTMLElement>("[data-back]")?.focus());
    }
  };

  /** Goes back from the preview to the list, focusing the first topic. */
  const back = () => {
    setPreview(null);
    requestAnimationFrame(() => focusFirst()?.focus());
  };

  return (
    <div className="wa-sheet">
      <div className="wa-sheet-bg" onClick={onClose} />
      <div ref={panel} className="wa-sheet-panel" role="dialog" aria-modal="true" aria-labelledby="wa-title">
        <button
          type="button"
          onClick={onClose}
          aria-label={t("close")}
          className="absolute end-3.5 top-3.5 grid size-11 cursor-pointer place-items-center rounded-full text-espresso hover:bg-espresso/7"
        >
          <CloseIcon size={18} />
        </button>
        <div className="flex items-start gap-3.5 pe-10">
          <span className="grid size-11 flex-none place-items-center rounded-full bg-espresso text-ivory">
            <WhatsAppIcon />
          </span>
          <div>
            <h2 id="wa-title" className="m-0 text-[21px] leading-[1.3] font-bold">
              {t("title")}
            </h2>
            <p className="mt-1.5 mb-0 text-[15px] leading-[1.6] text-cocoa">{t("intro")}</p>
          </div>
        </div>

        {preview === null ? (
          <ul className="mt-5 mb-0 list-none border-t border-espresso/14 p-0">
            {topics.map((topic) => (
              <li key={topic.key}>
                <button type="button" className="wa-sheet-topic" data-current={topic.key === current || undefined} onClick={() => pick(topic.message)}>
                  <span>{topic.label}</span>
                  <ArrowIcon size={16} />
                </button>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-5">
            <p className="mt-0 mb-2.5 text-sm text-cocoa">{t("yourMessage")}</p>
            <div className="rounded-2xl rounded-se-[4px] bg-champagne px-4 py-3.5 text-base leading-[1.7] whitespace-pre-line">{preview}</div>
            <p className="mt-3.5 mb-0 text-sm leading-[1.6] text-cocoa">
              <Tag className="me-2">{t("tag")}</Tag>
              {t("note")}
            </p>
            <button
              type="button"
              data-back
              onClick={back}
              className="mt-3.5 min-h-11 cursor-pointer rounded-full border border-espresso/35 bg-transparent px-[18px] text-[15px] text-espresso"
            >
              {t("another")}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/**
 * A button that opens the WhatsApp sheet. It is a button, not a link: it opens a dialog, and the
 * sheet decides whether WhatsApp opens.
 */
export function WhatsAppButton({ className, children, label }: { className?: string; children: ReactNode; label?: string }) {
  const open = useWhatsApp();
  return (
    <button type="button" onClick={open} aria-label={label} aria-haspopup="dialog" className={className}>
      {children}
    </button>
  );
}

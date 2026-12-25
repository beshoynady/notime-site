"use client";

/**
 * The three-step quote brief (D211, D222) and the live preview beside it. It holds the brief's
 * state, moves between the steps, checks each step before the next (validateBrief), and on send
 * opens WhatsApp with the message in a new tab, or the visitor's email app with it written (D341;
 * D213: no server, no fetch). While there is no
 * number (D221) the sent state says so and opens nothing. A `?need=` link preselects its tile,
 * read here on the client so the page stays static.
 */
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { useLeadChannelName } from "@/components/layout/lead-channel-capture";
import { contact } from "@/config/contact";
import { listSpecialties } from "@/content/specialties";
import type { Locale } from "@/lib/locale";
import {
  channelLine,
  emptyBrief,
  messageFromRows,
  parseNeed,
  quoteRows,
  validateBrief,
  type Brief,
  type BriefField,
  type BriefErrors,
  type QuoteLabels,
  type SendWay,
  type UpdateBrief,
} from "@/lib/quote-brief";
import { quoteEmail } from "@/lib/quote-email";
import { copyText } from "@/lib/copy-text";
import { revealDelay } from "@/lib/reveal";
import { waHref } from "@/lib/whatsapp";
import { BriefDetails } from "./brief-details";
import { BriefNav } from "./brief-nav";
import { BriefProgress } from "./brief-progress";
import { BriefProject } from "./brief-project";
import { BriefSent } from "./brief-sent";
import { BriefServices } from "./brief-services";
import { MessagePreview } from "./message-preview";

/** The last step's index (steps are 0, 1, 2). */
const LAST_STEP = 2;

/** The form control each step opens on (its `name`). */
const STEP_FIRST: readonly (keyof Brief)[] = ["needs", "deadline", "name"];

/** What takes the focus after a render: a form control by name, or the sent state's heading. */
type FocusTarget = { name: keyof Brief | "sent" };

/** The message words for this locale, read once from the messages files and the specialty data. */
function useQuoteLabels(): QuoteLabels {
  const t = useTranslations("contactPage.brief");
  const sheet = useTranslations("waSheet");
  const locale = useLocale() as Locale;
  return useMemo(
    () => ({
      hi: t("message.hi"),
      separator: t("message.separator"),
      source: sheet.raw("source") as string,
      rows: t.raw("message.rows"),
      needs: { ...Object.fromEntries(listSpecialties().map((s) => [s.slug, s.name[locale]])), whole: t("services.whole") } as QuoteLabels["needs"],
      deadlines: t.raw("project.deadlines"),
      starts: t.raw("project.starts"),
      locale,
    }),
    [t, sheet, locale],
  );
}

/** Focuses a form control by name; in a group (tiles, radios) the checked one, else the first. */
function focusControl(form: HTMLFormElement | null, name: string) {
  const item = form?.elements.namedItem(name);
  if (item instanceof RadioNodeList) {
    const controls = Array.from(item) as HTMLInputElement[];
    (controls.find((control) => control.checked) ?? controls[0])?.focus();
  } else if (item instanceof HTMLElement) {
    item.focus();
  }
}

export function QuoteBrief({ direct }: { direct: ReactNode }) {
  const t = useTranslations("contactPage.brief.byEmail");
  const labels = useQuoteLabels();
  const channel = useLeadChannelName();
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BriefErrors>({});
  // How the brief was sent, once it was.
  const [sent, setSent] = useState<SendWay | null>(null);
  // A long email's text reached the clipboard, ready to paste.
  const [copied, setCopied] = useState(false);
  // Values glow in the preview as they change, but not on the first render or a preselect.
  const [edited, setEdited] = useState(false);
  const [focusTarget, setFocusTarget] = useState<FocusTarget | null>(null);
  const form = useRef<HTMLFormElement>(null);
  const sentTitle = useRef<HTMLHeadingElement>(null);

  // The form is inert once sent, so the message on screen is always the one that was sent.
  const rows = quoteRows(brief, labels);
  const message = messageFromRows(rows, labels, channel);
  const href = waHref(contact.whatsapp, message);
  const email = quoteEmail(contact.email, brief, rows, labels, { subject: t("subject"), whatsapp: t("whatsapp"), paste: t("paste") }, channel);

  // A `?need=` link preselects its tile; the URL is only known in the browser.
  useEffect(() => {
    const need = parseNeed(location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL exists only after hydration
    if (need) setBrief((current) => ({ ...current, needs: [need] }));
  }, []);

  // Focus moves after the render that shows its target (a new step, an error, the sent state).
  useEffect(() => {
    if (focusTarget?.name === "sent") sentTitle.current?.focus();
    else if (focusTarget) focusControl(form.current, focusTarget.name);
  }, [focusTarget]);

  /** Changes one field and clears its error, as the prototype does while typing. */
  const update: UpdateBrief = (field, value) => {
    setBrief((current) => ({ ...current, [field]: value }));
    // Keeps only the shown errors that still hold, less the edited field's own (the date's goes
    // when the deadline is no longer a fixed date).
    const holding = validateBrief({ ...brief, [field]: value });
    setErrors((current) => {
      const kept = Object.entries(current).filter(([key, error]) => error && key !== field && holding[key as BriefField]);
      return kept.length === Object.keys(current).length ? current : Object.fromEntries(kept);
    });
    setEdited(true);
  };

  /** Shows the errors of a step (or of the whole brief) and focuses the first; true when there are none. */
  const passes = (stepToCheck?: number, way?: SendWay) => {
    const found = validateBrief(brief, stepToCheck, undefined, way);
    setErrors(found);
    const first = Object.keys(found)[0] as BriefField | undefined;
    if (first) setFocusTarget({ name: first });
    return !first;
  };

  /** Shows step `next` with focus on its first control. */
  const goTo = (next: number) => {
    setStep(next);
    setErrors({});
    setFocusTarget({ name: STEP_FIRST[next] });
  };

  /** Next on steps 1 and 2 (also on Enter); send on step 3. */
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step < LAST_STEP) {
      if (passes(step)) goTo(step + 1);
      return;
    }
    if (!passes()) return;
    // Opened inside the click, so the browser lets the new tab through.
    if (href) window.open(href, "_blank", "noopener");
    showSent("whatsapp");
  };

  /** "Send by email": opens the visitor's email app; a request too long for the link is copied first, to paste there. */
  const sendByEmail = async () => {
    if (!passes(undefined, "email")) return;
    if (email.paste) setCopied(await copyText(email.text));
    location.assign(email.href);
    showSent("email");
  };

  /** Shows the sent state, with the focus on its heading. */
  const showSent = (way: SendWay) => {
    setSent(way);
    setFocusTarget({ name: "sent" });
  };

  /** Back to step 1 with the same answers, as the prototype does. */
  const startAgain = () => {
    setSent(null);
    goTo(0);
  };

  return (
    <div className="q-grid">
      <div className="q-card ct-rise" data-sent={sent ? "" : undefined} style={revealDelay(0.18)}>
        <BriefProgress step={step} />
        <form ref={form} className="q-form" noValidate onSubmit={submit} inert={!!sent}>
          <BriefServices step={0} current={step} brief={brief} errors={errors} onChange={update} />
          <BriefProject step={1} current={step} brief={brief} errors={errors} onChange={update} />
          <BriefDetails step={2} current={step} brief={brief} errors={errors} onChange={update} />
          <BriefNav step={step} lastStep={LAST_STEP} onBack={() => goTo(step - 1)} onEmail={sendByEmail} />
        </form>
        <div className="q-ok">
          {sent && <BriefSent message={message} href={href} email={sent === "email" ? email : undefined} emailCopied={copied} titleRef={sentTitle} onAgain={startAgain} />}
        </div>
      </div>
      {/* The side column: the preview, then the direct ways to reach us (above it from 1024px). */}
      <div className="q-side ct-rise" style={revealDelay(0.27)}>
        <MessagePreview hi={labels.hi} rows={rows} closing={channelLine(labels, channel)} glow={edited} />
        {direct}
      </div>
    </div>
  );
}

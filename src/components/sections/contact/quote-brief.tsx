"use client";

/**
 * The three-step quote brief (D211, D222) and the live preview beside it. It holds the brief's
 * state, moves between the steps, checks each step before the next (validateBrief), and on send
 * opens WhatsApp with the message in a new tab (D213: no server, no fetch). While there is no
 * number (D221) the sent state says so and opens nothing. A `?need=` link preselects its tile,
 * read here on the client so the page stays static.
 */
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { readLeadChannel } from "@/components/layout/lead-channel-capture";
import { contact } from "@/config/contact";
import { listSpecialties } from "@/content/specialties";
import type { Locale } from "@/lib/locale";
import { revealDelay } from "@/lib/reveal";
import { buildQuoteMessage, channelLine, emptyBrief, parseNeed, quoteRows, START_CHOICES, validateBrief, type Brief, type BriefErrors, type QuoteLabels } from "@/lib/quote-brief";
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
      starts: Object.fromEntries(START_CHOICES.map((choice) => [choice, t(`project.starts.${choice}`)])) as QuoteLabels["starts"],
    }),
    [t, sheet, locale],
  );
}

/** The visit's channel in this locale's words ("Instagram", «إنستغرام»), or null. */
function useChannelName() {
  const t = useTranslations("leadChannels");
  return () => {
    const key = readLeadChannel();
    return key ? t(key) : null;
  };
}

export function QuoteBrief({ direct }: { direct: ReactNode }) {
  const labels = useQuoteLabels();
  const channelName = useChannelName();
  const [brief, setBrief] = useState<Brief>(emptyBrief);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<BriefErrors>({});
  const [sentMessage, setSentMessage] = useState<string | null>(null);
  const [channel, setChannel] = useState<string | null>(null);
  // Values glow in the preview as they change, but not on the first render.
  const [edited, setEdited] = useState(false);
  const card = useRef<HTMLDivElement>(null);

  // A `?need=` link preselects its tile; the channel is only known in the browser.
  useEffect(() => {
    const need = parseNeed(location.search);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL and storage exist only after hydration
    if (need) setBrief((current) => ({ ...current, needs: [need] }));
    setChannel(channelName());
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on arrival
  }, []);

  /** Changes one field and clears its error, as the prototype does while typing. */
  const update = <K extends keyof Brief>(field: K, value: Brief[K]) => {
    setBrief((current) => ({ ...current, [field]: value }));
    setErrors((current) => (field in current ? { ...current, [field]: undefined } : current));
    setEdited(true);
  };

  /** Moves focus to the first control of the step, or of its first error. */
  const focusIn = (selector: string) => card.current?.querySelector<HTMLElement>(selector)?.focus();

  /** Shows a step's errors and focuses the first one; returns whether the step can go on. */
  const check = (stepToCheck?: number) => {
    const found = validateBrief(brief, stepToCheck);
    flushSync(() => setErrors(found));
    if (Object.keys(found).length === 0) return true;
    // Radios can't carry aria-invalid, so the start choice marks itself with data-invalid.
    focusIn("[aria-invalid='true'], [data-invalid]");
    return false;
  };

  /** Shows step `next` and puts focus on its first control. */
  const goTo = (next: number) => {
    flushSync(() => {
      setStep(next);
      setErrors({});
    });
    focusIn(`[data-step="${next}"] :is(input:checked, input:not([type="radio"]), textarea)`);
  };

  /** Next on steps 1 and 2 (also on Enter); send on step 3. */
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (step < LAST_STEP) {
      if (check(step)) goTo(step + 1);
      return;
    }
    if (!check()) return;
    const name = channelName();
    const message = buildQuoteMessage(brief, labels, name);
    const href = waHref(contact.whatsapp, message);
    // Opened inside the click, so the browser lets the new tab through.
    if (href) window.open(href, "_blank", "noopener");
    flushSync(() => {
      setChannel(name);
      setSentMessage(message);
    });
    card.current?.querySelector<HTMLElement>("[data-sent-title]")?.focus();
  };

  /** Back to step 1 with the same answers, as the prototype does. */
  const startAgain = () => {
    flushSync(() => setSentMessage(null));
    goTo(0);
  };

  const sent = sentMessage !== null;
  return (
    <div className="q-grid">
      <div ref={card} className="q-card ct-rise" data-sent={sent || undefined} style={revealDelay(0.18)}>
        <BriefProgress step={step} />
        <form className="q-form" noValidate onSubmit={submit} inert={sent}>
          <BriefServices step={0} current={step} needs={brief.needs} error={errors.needs} onChange={(needs) => update("needs", needs)} />
          <BriefProject step={1} current={step} brief={brief} error={errors.start} onChange={update} />
          <BriefDetails step={2} current={step} brief={brief} errors={errors} onChange={update} />
          <BriefNav step={step} lastStep={LAST_STEP} onBack={() => goTo(step - 1)} />
        </form>
        <div className="q-ok" role="status">
          {sent && <BriefSent message={sentMessage} href={waHref(contact.whatsapp, sentMessage)} onAgain={startAgain} />}
        </div>
      </div>
      <MessagePreview hi={labels.hi} rows={quoteRows(brief, labels)} closing={channelLine(labels, channel)} glow={edited}>
        {direct}
      </MessagePreview>
    </div>
  );
}

/**
 * The Contact hero: label, heading (the page's LCP, rendered at once and risen in by CSS), lead,
 * then the brief card with the live preview beside it. Only the brief's own copy goes to the
 * browser, through its own message provider. The hero meets the steps on a straight edge, as on
 * the board (its dune never shows there, as on About, D234).
 */
import { NextIntlClientProvider, useMessages, useTranslations } from "next-intl";
import { ContourLayer } from "@/components/ui/contour-layer";
import { revealStep } from "@/lib/reveal";
import { QuoteBrief } from "./quote-brief";
import { ReachUs } from "./reach-us";

export function ContactHero() {
  const t = useTranslations("contactPage.hero");
  const messages = useMessages();
  const briefMessages = {
    contactPage: { brief: messages.contactPage.brief },
    waSheet: messages.waSheet,
    leadChannels: messages.leadChannels,
  };
  return (
    <section className="ct-hero" aria-labelledby="contact-title">
      <ContourLayer className="ct-contours" />
      <div className="ct-box">
        <div className="q-head">
          <p className="ct-lab ct-rise">{t("label")}</p>
          <h1 id="contact-title" className="ct-h1 ct-rise" style={revealStep(1)}>
            {t("title")}
          </h1>
          <p className="ct-lead ct-rise" style={revealStep(2)}>
            {t("lead")}
          </p>
        </div>
        <NextIntlClientProvider messages={briefMessages}>
          <QuoteBrief direct={<ReachUs />} />
        </NextIntlClientProvider>
      </div>
    </section>
  );
}

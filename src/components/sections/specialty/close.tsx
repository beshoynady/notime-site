/**
 * The close, on the champagne ground the footer continues: one line, a short lead, the quote
 * button with the specialty chosen (D222) and the WhatsApp button, which opens the ready-message
 * sheet with this specialty first (D212).
 */
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/layout/whatsapp-sheet";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ChatIcon } from "@/components/ui/icons";
import type { SpecialtySlug } from "@/content/specialties";
import type { SpecialtyCopy } from "@/content/specialty-pages";
import { quoteHref } from "@/lib/quote-brief";

interface CloseProps {
  slug: SpecialtySlug;
  close: SpecialtyCopy["close"];
  /** The hero's quote label ("Get a quote for your event"), used again here. */
  quote: string;
}

export function SpecialtyClose({ slug, close, quote }: CloseProps) {
  const menu = useTranslations("mobileMenu");
  return (
    <section className="sp-close" aria-labelledby="sp-close-title">
      <div className="sp-box sp-close-in">
        <h2 id="sp-close-title" className="sp-h2">
          {close.title}
        </h2>
        <p className="sp-lead">{close.lead}</p>
        <div className="sp-close-acts">
          <ButtonLink href={quoteHref(slug)} size="lg" className="sp-btn">
            {quote}
          </ButtonLink>
          <WhatsAppButton className={buttonClass("outline", "lg", "sp-btn")}>
            <ChatIcon />
            {menu("whatsapp")}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

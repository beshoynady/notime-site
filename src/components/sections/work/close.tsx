/** Work's close, on the champagne ground the footer continues: Home's closing words, the quote button and WhatsApp. */
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/layout/whatsapp-sheet";
import { ButtonLink, buttonClass } from "@/components/ui/button-link";

export function WorkClose() {
  const t = useTranslations();
  return (
    <section className="wk-close bg-champagne" aria-labelledby="work-close-title">
      <div className="wk-box">
        <h2 id="work-close-title" className="wk-h2">
          {t("home.close.title")}
        </h2>
        <p className="wk-message">{t("home.close.lead")}</p>
        <div className="wk-close-acts">
          <ButtonLink href="/contact" size="lg" className="px-7">
            {t("header.quote")}
          </ButtonLink>
          <WhatsAppButton className={buttonClass("outline", "lg", "px-7")}>{t("mobileMenu.whatsapp")}</WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

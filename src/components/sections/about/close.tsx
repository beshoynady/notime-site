/**
 * The close: "It's time to start", with the quote button and the WhatsApp button, which opens the
 * ready-message sheet (D212). The site footer follows on the same champagne ground.
 */
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/layout/whatsapp-sheet";
import { buttonClass, ButtonLink } from "@/components/ui/button-link";
import { ContourLayer } from "@/components/ui/contour-layer";
import { ChatIcon } from "@/components/ui/icons";

export function AboutClose() {
  const t = useTranslations("aboutPage.close");
  const header = useTranslations("header");
  const menu = useTranslations("mobileMenu");
  return (
    <section className="ab-close" aria-labelledby="close-title">
      <ContourLayer className="ab-contours" />
      <div className="ab-box ab-close-in">
        <p className="ab-lab">{t("label")}</p>
        <h2 id="close-title" className="ab-h2">
          {t("title")}
        </h2>
        <p className="ab-lead">{t("lead")}</p>
        <div className="ab-close-acts">
          <ButtonLink href="/contact" size="lg" className="ab-btn">
            {header("quote")}
          </ButtonLink>
          <WhatsAppButton className={buttonClass("outline", "lg", "ab-btn cursor-pointer bg-transparent")}>
            <ChatIcon />
            {menu("whatsapp")}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

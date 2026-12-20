/**
 * The close: "Set the date", with the quote button and the WhatsApp button (which opens the
 * ready-message sheet, D212). The footer's dune rises over its lower part.
 */
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/layout/whatsapp-sheet";
import { ButtonLink, buttonClass } from "@/components/ui/button-link";
import { SectionDune } from "@/components/ui/dune-edge";
import { WhatsAppIcon } from "@/components/ui/icons";

export function Close() {
  const t = useTranslations("home.close");
  const header = useTranslations("header");
  const menu = useTranslations("mobileMenu");
  return (
    <section className="hm-sec hm-close bg-ivory" aria-labelledby="close-title">
      <SectionDune shape="swell" ground="ivory" />
      <div className="hm-z" data-rise="20">
        <h2 id="close-title" className="hm-h2">
          {t("title")}
        </h2>
        <p className="hm-lead">{t("lead")}</p>
        <div className="hm-close-acts">
          <ButtonLink href="/contact" size="lg" className="px-7 font-medium">
            {header("quote")}
          </ButtonLink>
          <WhatsAppButton className={buttonClass("outline", "lg", "cursor-pointer bg-transparent px-7 font-medium")}>
            <WhatsAppIcon className="md:hidden" />
            {menu("whatsapp")}
          </WhatsAppButton>
        </div>
      </div>
    </section>
  );
}

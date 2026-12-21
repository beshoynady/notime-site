/**
 * "Or reach us directly", under the preview: email as a plain mailto (D213), WhatsApp through the
 * site's WhatsApp sheet, and the Dubai base. While the number is a test one, or missing, the
 * WhatsApp row carries the «رقم مؤقت» tag (D221, D222.4, D253).
 */
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/layout/whatsapp-sheet";
import { EmailAddress } from "@/components/ui/email-address";
import { Tag } from "@/components/ui/tag";
import { contact } from "@/config/contact";

export function ReachUs() {
  const t = useTranslations("contactPage.direct");
  const sheet = useTranslations("waSheet");
  const number = contact.whatsapp ? contact.whatsappDisplay : "+971 5X XXX XXXX"; // TODO: replace placeholder (OQ 26)
  return (
    <div className="q-alt">
      <p className="q-sl">{t("title")}</p>
      <a className="q-row" href={`mailto:${contact.email}`}>
        <span>{t("email")}</span>
        <b className="lat" dir="ltr">
          <EmailAddress />
        </b>
      </a>
      <WhatsAppButton className="q-row">
        <span>{t("whatsapp")}</span>
        <b className="lat" dir="ltr">
          {number}
        </b>
        {(!contact.whatsapp || contact.whatsappIsTemporary) && <Tag>{sheet("tag")}</Tag>}
      </WhatsAppButton>
      <div className="q-row">
        <span>{t("base")}</span>
        <b>{t("baseValue")}</b>
      </div>
    </div>
  );
}

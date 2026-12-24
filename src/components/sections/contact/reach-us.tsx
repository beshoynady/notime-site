/**
 * "Reach us directly", in the side column beside the brief (D310): four buttons, two by two, in
 * this order: WhatsApp (the strongest, through the site's WhatsApp sheet), email as a plain mailto
 * (D213), then Instagram and Facebook. The WhatsApp and email buttons show the number and the
 * address beside their logos, and say "WhatsApp" and "Email" to screen readers.
 * While the number is a test one, or missing, the WhatsApp button carries the «رقم مؤقت» tag
 * (D221, D222.4, D253). The Dubai base follows as one line; the preview places both (on desktop
 * the buttons above it, on phones after it).
 */
import { useTranslations } from "next-intl";
import { WhatsAppButton } from "@/components/layout/whatsapp-sheet";
import { EmailAddress } from "@/components/ui/email-address";
import { MailIcon, WhatsAppIcon } from "@/components/ui/icons";
import { SocialLinks } from "@/components/ui/social-links";
import { Tag } from "@/components/ui/tag";
import { contact } from "@/config/contact";

export function ReachUs() {
  const t = useTranslations("contactPage.direct");
  const sheet = useTranslations("waSheet");
  const number = contact.whatsapp ? contact.whatsappDisplay : "+971 5X XXX XXXX"; // TODO: replace placeholder (OQ 26)
  return (
    <>
      <div className="q-reach">
        <p className="q-sl">{t("title")}</p>
        <div className="q-reach-grid">
          <WhatsAppButton className="q-btn q-btn-solid">
            <WhatsAppIcon />
            <span className="q-btn-t">
              <span className="sr-only">{t("whatsapp")}</span>
              <span className="lat" dir="ltr">
                {number}
              </span>
              {(!contact.whatsapp || contact.whatsappIsTemporary) && <Tag className="bg-ivory/20 text-ivory">{sheet("tag")}</Tag>}
            </span>
          </WhatsAppButton>
          <a className="q-btn q-btn-line" href={`mailto:${contact.email}`}>
            <MailIcon />
            <span className="q-btn-t">
              <span className="sr-only">{t("email")}</span>
              <span className="lat" dir="ltr">
                <EmailAddress />
              </span>
            </span>
          </a>
          <SocialLinks className="q-btn" withNames />
        </div>
      </div>
      <p className="q-base">{t("base")}</p>
    </>
  );
}

"use client";

/**
 * Back, Next and the two ways to send (D341). Next and "Send on WhatsApp" are the form's submit
 * button (only one shows at a time), so Enter in a field moves on too; the form decides which it
 * was from the step. "Send by email" stands beside it on the last step.
 */
import { useTranslations } from "next-intl";
import { ChatIcon, MailIcon } from "@/components/ui/icons";

export function BriefNav({ step, lastStep, onBack, onEmail }: { step: number; lastStep: number; onBack: () => void; onEmail: () => void }) {
  const t = useTranslations("contactPage.brief");
  return (
    <div className="q-nav">
      {step > 0 && (
        <button type="button" className="q-back" onClick={onBack}>
          {t("back")}
        </button>
      )}
      {step === lastStep && (
        <button type="button" className="q-mail" onClick={onEmail}>
          <MailIcon />
          <span>{t("byEmail.send")}</span>
        </button>
      )}
      <button type="submit" className="q-next">
        {step < lastStep ? (
          t("next")
        ) : (
          <>
            <ChatIcon />
            <span>{t("send")}</span>
          </>
        )}
      </button>
    </div>
  );
}

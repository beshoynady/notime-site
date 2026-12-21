"use client";

/**
 * Back, Next and "Send on WhatsApp". Next and Send are the form's submit button (only one shows at
 * a time), so Enter in a field moves on too; the form decides which it was from the step.
 */
import { useTranslations } from "next-intl";
import { ChatIcon } from "@/components/ui/icons";

export function BriefNav({ step, lastStep, onBack }: { step: number; lastStep: number; onBack: () => void }) {
  const t = useTranslations("contactPage.brief");
  return (
    <div className="q-nav">
      {step > 0 && (
        <button type="button" className="q-back" onClick={onBack}>
          {t("back")}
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

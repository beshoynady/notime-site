"use client";

/**
 * Step 3: name and company side by side on desktop, the WhatsApp number and email (typed left to
 * right in both languages), and the privacy line. Name and number are required; email is
 * checked only when given.
 */
import { useTranslations } from "next-intl";
import { FormField } from "@/components/ui/form-field";
import { Link } from "@/i18n/navigation";
import type { Brief, BriefErrors } from "@/lib/quote-brief";
import { BriefStep } from "./brief-step";

type Update = <K extends keyof Brief>(field: K, value: Brief[K]) => void;

export function BriefDetails({ step, current, brief, errors, onChange }: { step: number; current: number; brief: Brief; errors: BriefErrors; onChange: Update }) {
  const t = useTranslations("contactPage.brief");
  const error = (field: keyof BriefErrors) => (errors[field] ? t(`errors.${errors[field]}`) : undefined);
  return (
    <BriefStep step={step} current={current} title={t("details.title")}>
      <div className="q-two">
        <FormField id="q-name" label={t("details.name")} autoComplete="name" required value={brief.name} error={error("name")} onChange={(e) => onChange("name", e.target.value)} />
        <FormField
          id="q-company"
          label={t("details.company")}
          optional={t("optional")}
          autoComplete="organization"
          value={brief.company}
          onChange={(e) => onChange("company", e.target.value)}
        />
      </div>
      <FormField
        id="q-whatsapp"
        label={t("details.whatsapp")}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        dir="ltr"
        className="lat"
        placeholder="+971 5X XXX XXXX"
        required
        value={brief.whatsapp}
        error={error("whatsapp")}
        onChange={(e) => onChange("whatsapp", e.target.value)}
      />
      <FormField
        id="q-email"
        label={t("details.email")}
        optional={t("optional")}
        type="email"
        autoComplete="email"
        dir="ltr"
        className="lat"
        placeholder="name@company.com"
        value={brief.email}
        error={error("email")}
        onChange={(e) => onChange("email", e.target.value)}
      />
      <p className="q-pv">
        {t("details.privacy")} <Link href="/privacy">{t("details.privacyLink")}</Link>
      </p>
    </BriefStep>
  );
}

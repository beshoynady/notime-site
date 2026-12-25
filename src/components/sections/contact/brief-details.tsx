"use client";

/**
 * Step 3: name and company side by side on desktop, the WhatsApp number and email (typed left to
 * right in both languages), and the privacy line. Name is required, and the number too unless the
 * brief goes by email (D341), as its label says; email is checked only when given.
 */
import { useTranslations } from "next-intl";
import { FormField } from "@/components/ui/form-field";
import { Link } from "@/i18n/navigation";
import { BriefStep, useErrorText, type StepProps } from "./brief-step";

export function BriefDetails({ step, current, brief, errors, onChange }: StepProps) {
  const t = useTranslations("contactPage.brief");
  const error = useErrorText(errors);
  return (
    <BriefStep step={step} current={current} title={t("details.title")}>
      <div className="q-two">
        <FormField
          id="q-name"
          name="name"
          label={t("details.name")}
          autoComplete="name"
          required
          value={brief.name}
          error={error("name")}
          onChange={(e) => onChange("name", e.target.value)}
        />
        <FormField
          id="q-company"
          name="company"
          label={t("details.company")}
          optional={t("optional")}
          autoComplete="organization"
          value={brief.company}
          onChange={(e) => onChange("company", e.target.value)}
        />
      </div>
      <FormField
        id="q-whatsapp"
        name="whatsapp"
        label={t("details.whatsapp")}
        optional={t("byEmail.optional")}
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        dir="ltr"
        className="lat"
        placeholder="+971 5X XXX XXXX"
        value={brief.whatsapp}
        error={error("whatsapp")}
        onChange={(e) => onChange("whatsapp", e.target.value)}
      />
      <FormField
        id="q-email"
        name="email"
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

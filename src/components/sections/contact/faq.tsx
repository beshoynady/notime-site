/** The five questions asked first, beside their heading on desktop, as the shared FAQ disclosure. */
import { useTranslations } from "next-intl";
import { FaqList } from "@/components/ui/faq-list";

/** The question numbers, in order (contactPage.faq.q1/a1 …). */
const QUESTIONS = [1, 2, 3, 4, 5] as const;

export function ContactFaq() {
  const t = useTranslations("contactPage");
  const items = QUESTIONS.map((n) => ({ question: t(`faq.q${n}`), answer: t(`faq.a${n}`) }));
  return (
    <section className="ct-sec ct-faq" data-reveal aria-labelledby="faq-title">
      <div className="ct-box">
        <h2 id="faq-title" className="ct-h2 rv">
          {t("faqTitle")}
        </h2>
        <FaqList items={items} className="rv" />
      </div>
    </section>
  );
}

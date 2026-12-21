/**
 * The specialty's questions, beside their heading on desktop, in the shared FAQ disclosure (D260:
 * `FaqList` matches the board's `.qa` as it is, so the page uses it unchanged).
 */
import { FaqList } from "@/components/ui/faq-list";
import type { SpecialtyPage } from "@/content/specialty-pages";
import type { Locale } from "@/lib/locale";

export function SpecialtyFaq({ faq, locale }: { faq: SpecialtyPage["faq"]; locale: Locale }) {
  const items = faq.items.map((item) => ({ question: item.question[locale], answer: item.answer[locale] }));
  return (
    <section className="sp-sec sp-faq" data-reveal aria-labelledby="sp-faq-title">
      <div className="sp-box">
        <h2 id="sp-faq-title" className="sp-h2 rv">
          {faq.title[locale]}
        </h2>
        <FaqList items={items} className="rv" />
      </div>
    </section>
  );
}

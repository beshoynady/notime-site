/**
 * The specialty's questions, beside their heading on desktop, in the shared FAQ disclosure (D260:
 * `FaqList` matches the board's `.qa` as it is, so the page uses it unchanged).
 */
import { FaqList } from "@/components/ui/faq-list";
import type { SpecialtyCopy } from "@/content/specialty-pages";

export function SpecialtyFaq({ faq }: { faq: SpecialtyCopy["faq"] }) {
  return (
    <section className="sp-sec sp-faq" data-reveal aria-labelledby="sp-faq-title">
      <div className="sp-box">
        <h2 id="sp-faq-title" className="sp-h2 rv">
          {faq.title}
        </h2>
        <FaqList items={faq.items} className="rv" />
      </div>
    </section>
  );
}

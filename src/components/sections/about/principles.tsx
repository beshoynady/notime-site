/** The principles: four things that stay the same on every project, in two columns on desktop. */
import { useTranslations } from "next-intl";
import { NextDune } from "@/components/ui/dune-edge";
import { revealDelay } from "@/lib/reveal";

/** The four principles, in order (their copy is under aboutPage.principles.items). */
const principles = ["oneRoof", "conceptToGuest", "bilingual", "eightMarkets"] as const;

export function AboutPrinciples() {
  const t = useTranslations("aboutPage.principles");
  return (
    <section className="ab-sec ab-prin" data-reveal aria-labelledby="principles-title">
      <div className="ab-box">
        <h2 id="principles-title" className="ab-h2 rv">
          {t("title")}
        </h2>
        <ul className="ab-prin-l">
          {principles.map((key, i) => (
            <li key={key} className="rv" style={revealDelay(0.09 * i)}>
              <h3>{t(`items.${key}.name`)}</h3>
              <p>{t(`items.${key}.text`)}</p>
            </li>
          ))}
        </ul>
      </div>
      <NextDune ground="ivory" />
    </section>
  );
}

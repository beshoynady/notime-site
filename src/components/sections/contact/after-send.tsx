/** "What happens after you send it": the three steps after a brief arrives, in order (a real sequence, so numbered). */
import { useTranslations } from "next-intl";
import { NextDune } from "@/components/ui/dune-edge";
import { revealStep } from "@/lib/reveal";

/** The steps, in order (their copy is under contactPage.after.steps). */
const STEPS = ["reply", "call", "plan"] as const;

export function ContactAfterSend() {
  const t = useTranslations("contactPage.after");
  return (
    <section className="ct-sec ct-steps" data-reveal aria-labelledby="after-title">
      <div className="ct-box">
        <h2 id="after-title" className="ct-h2 rv">
          {t("title")}
        </h2>
        <ol className="ct-steps-l">
          {STEPS.map((key, i) => (
            <li key={key} className="rv" style={revealStep(i + 1)}>
              <small className="lat">{String(i + 1).padStart(2, "0")}</small>
              <p>{t(`steps.${key}`)}</p>
            </li>
          ))}
        </ol>
      </div>
      <NextDune ground="ivory" />
    </section>
  );
}

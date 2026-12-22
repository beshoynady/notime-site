/**
 * "The way": how the specialty works, in steps along one line, on the champagne ground. On desktop
 * the line draws across once the section is in view and each stop fills in turn (CSS, on the
 * reveal); on phones the steps run down a line that is already drawn. A dune rises into the services.
 */
import type { CSSProperties, ReactNode } from "react";
import { NextDune } from "@/components/ui/dune-edge";
import type { SpecialtyCopy } from "@/content/specialty-pages";
import { revealStep } from "@/lib/reveal";

/** `ground` is the page's living ground behind the steps, if it has one (D295). */
export function SpecialtyWay({ way, ground }: { way: SpecialtyCopy["way"]; ground?: ReactNode }) {
  return (
    <section className="sp-sec sp-way" data-reveal aria-labelledby="sp-way-title">
      {ground}
      <div className="sp-box">
        <h2 id="sp-way-title" className="sp-h2 rv">
          {way.title}
        </h2>
        <ol className="sp-way-line">
          {way.steps.map((step, i) => (
            <li key={i} className="rv" style={{ ...revealStep(i + 1), "--i": i } as CSSProperties}>
              <i aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
            </li>
          ))}
        </ol>
      </div>
      <NextDune ground="ivory" />
    </section>
  );
}

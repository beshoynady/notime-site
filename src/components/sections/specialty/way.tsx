/**
 * "The way": how the specialty works, in steps along one line, on the champagne ground. The steps
 * arrive one after another once the line is well in view, at every width (D314): the line draws to
 * a stop, the stop fills, its title and text appear, then the next (SpecialtyMotion sets
 * `data-steps`, the CSS plays it). Without script, or with less motion, everything is there at
 * once. A dune rises into the services.
 */
import type { CSSProperties, ReactNode } from "react";
import { NextDune } from "@/components/ui/dune-edge";
import type { SpecialtyCopy } from "@/content/specialty-pages";

/** `ground` is the page's living ground behind the steps, if it has one (D295). */
export function SpecialtyWay({ way, ground }: { way: SpecialtyCopy["way"]; ground?: ReactNode }) {
  return (
    <section className="sp-sec sp-way" data-reveal aria-labelledby="sp-way-title">
      {ground}
      <div className="sp-box">
        <h2 id="sp-way-title" className="sp-h2 rv">
          {way.title}
        </h2>
        <ol className="sp-way-line" data-way style={{ "--steps": way.steps.length } as CSSProperties}>
          {way.steps.map((step, i) => (
            <li key={i} style={{ "--i": i } as CSSProperties}>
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

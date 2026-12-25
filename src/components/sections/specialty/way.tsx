/**
 * "The way": how the specialty works, in steps along one line, on the champagne ground. All of it is
 * there as soon as the section is (D337). A dune rises into the services.
 */
import { NextDune } from "@/components/ui/dune-edge";
import type { SpecialtyCopy } from "@/content/specialty-pages";

export function SpecialtyWay({ way }: { way: SpecialtyCopy["way"] }) {
  return (
    <section className="sp-sec sp-way" aria-labelledby="sp-way-title">
      <div className="sp-box">
        <h2 id="sp-way-title" className="sp-h2">
          {way.title}
        </h2>
        <ol className="sp-way-line">
          {way.steps.map((step, i) => (
            <li key={i}>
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

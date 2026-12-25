/** A slim band under the hero with a link to every service's own section on the page (D329). */
import type { SpecialtyCopy } from "@/content/specialty-pages";

/** The band's id, where the hero's second button goes. */
export const LIST_ID = "services-list";

export function ServicesList({ list }: { list: NonNullable<SpecialtyCopy["hero"]["list"]> }) {
  return (
    <nav id={LIST_ID} className="sp-list" aria-labelledby="sp-list-title">
      <div className="sp-box">
        <h2 id="sp-list-title">{list.title}</h2>
        <ul>
          {list.links.map(({ anchor, name }) => (
            <li key={anchor}>
              <a href={`#${anchor}`}>{name}</a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}

import type { Dictionary } from "../i18n/types";
import { SectionHeading } from "./SectionHeading";

export function Expertise({ t }: { t: Dictionary }) {
  return (
    <section className="section container" id="especialidad">
      <SectionHeading heading={t.expertise.heading} />
      <div className="expertise-grid">
        {t.expertise.items.map((item) => (
          <article className="expertise-card" key={item.id}>
            <p className="label card-number">{item.id}</p>
            <h3>{item.title}</h3>
            <p>{item.description}</p>
            <ul className="tag-list" aria-label={t.a11y.techOf(item.title)}>
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}

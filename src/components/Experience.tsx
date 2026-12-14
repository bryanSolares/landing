import type { Dictionary } from "../i18n/types";
import { SectionHeading } from "./SectionHeading";

export function Experience({ t }: { t: Dictionary }) {
  return (
    <section className="section container" id="experiencia">
      <SectionHeading heading={t.experience.heading} />
      <div className="rows">
        {t.experience.items.map((item) => (
          <article className="row experience-row" key={item.period}>
            <p className="label num">{item.period}</p>
            <div>
              <h3>{item.role}</h3>
              <p className="row-company">{item.company}</p>
            </div>
            <p className="row-description">{item.description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

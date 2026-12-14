import { profile } from "../content";
import type { Dictionary } from "../i18n/types";
import { SectionHeading } from "./SectionHeading";

export function Projects({ t }: { t: Dictionary }) {
  const { github } = t.projects;
  return (
    <section className="projects-section" id="proyectos">
      <div className="section container">
        <SectionHeading heading={t.projects.heading} />
        <div className="projects-list">
          {t.projects.items.map((project, index) => (
            <article className="project-row" key={project.title}>
              <p className="label num project-index">0{index + 1}</p>
              <div className="project-main">
                <p className="label project-eyebrow">{project.eyebrow}</p>
                <h3>{project.title}</h3>
                <p>{project.summary}</p>
                <ul
                  className="tag-list"
                  aria-label={t.a11y.techOf(project.title)}
                >
                  {project.tags.map((tag) => (
                    <li key={tag}>{tag}</li>
                  ))}
                </ul>
              </div>
              <div className="project-result">
                <span className="label">{t.projects.resultLabel}</span>
                <strong>{project.result}</strong>
              </div>
            </article>
          ))}
        </div>
        <a
          className="github-panel"
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          <div>
            <span className="label">{github.label}</span>
            <h3>{github.title}</h3>
            <p>{github.body}</p>
          </div>
          <span className="github-arrow" aria-hidden="true">
            ↗
          </span>
        </a>
      </div>
    </section>
  );
}

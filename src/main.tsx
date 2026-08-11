import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  certifications,
  experience,
  expertise,
  impact,
  profile,
  projects,
} from "./content";
import "@fontsource/saira-condensed/latin-400.css";
import "@fontsource/saira-condensed/latin-500.css";
import "@fontsource/saira-condensed/latin-600.css";
import "@fontsource/saira-condensed/latin-700.css";
import "@fontsource/alegreya-sans/latin-400.css";
import "@fontsource/alegreya-sans/latin-500.css";
import "@fontsource/alegreya-sans/latin-700.css";
import "@fontsource/azeret-mono/latin-400.css";
import "@fontsource/azeret-mono/latin-500.css";
import "./styles.css";

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

type ThemePreference = "system" | "dark" | "light";

const themeLabels: Record<ThemePreference, string> = {
  system: "Sistema",
  dark: "Oscuro",
  light: "Claro",
};

function applyTheme(preference: ThemePreference) {
  const root = document.documentElement;
  if (preference === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.dataset.theme = preference;
  }

  const resolvedTheme =
    preference === "system"
      ? window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark"
      : preference;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", resolvedTheme === "dark" ? "#0d2b26" : "#ebe4d5");
}

function readThemePreference(): ThemePreference {
  try {
    const savedPreference = window.localStorage.getItem("theme");
    return savedPreference === "dark" || savedPreference === "light"
      ? savedPreference
      : "system";
  } catch {
    return "system";
  }
}

function saveThemePreference(preference: ThemePreference) {
  try {
    if (preference === "system") {
      window.localStorage.removeItem("theme");
    } else {
      window.localStorage.setItem("theme", preference);
    }
  } catch {
    // The selected theme still applies for the current page session.
  }
}

function ThemeControl() {
  const [preference, setPreference] =
    useState<ThemePreference>(readThemePreference);

  useEffect(() => {
    applyTheme(preference);

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const followSystem = () => {
      if (preference === "system") {
        applyTheme("system");
      }
    };

    media.addEventListener("change", followSystem);
    return () => media.removeEventListener("change", followSystem);
  }, [preference]);

  const cycleTheme = () => {
    const nextPreference: ThemePreference =
      preference === "system"
        ? "dark"
        : preference === "dark"
          ? "light"
          : "system";

    setPreference(nextPreference);
    applyTheme(nextPreference);
    saveThemePreference(nextPreference);
  };

  return (
    <button
      className="theme-control"
      type="button"
      onClick={cycleTheme}
      aria-label={`Tema actual: ${themeLabels[preference]}. Cambiar tema`}
      title="Alternar entre tema del sistema, oscuro y claro"
    >
      <span className="theme-indicator" aria-hidden="true" />
      <span>{themeLabels[preference]}</span>
    </button>
  );
}

function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Ir al contenido
      </a>

      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Bryan Solares, inicio">
          <span className="brand-mark">BS</span>
          <span className="brand-role">Sistemas críticos<br />Guatemala / UTC−6</span>
        </a>
        <nav className="desktop-nav" aria-label="Navegación principal">
          <a href="#especialidad">Especialidad</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#experiencia">Experiencia</a>
        </nav>
        <div className="header-actions">
          <ThemeControl />
          <a
            className="header-cta"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            Hablemos <Arrow />
          </a>
        </div>
      </header>

      <main id="contenido">
        <section className="hero" id="inicio">
          <div className="hero-copy">
            <p className="kicker"><span /> Bryan Solares — Senior Backend Engineer</p>
            <h1>
              Calma<br /><span>bajo carga.</span>
            </h1>
            <p className="hero-intro">
              Diseño plataformas de pagos y arquitecturas distribuidas sobre AWS para el momento en que la concurrencia aumenta, una dependencia falla y el sistema debe seguir respondiendo.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#proyectos">
                Ver trabajo destacado <span aria-hidden="true">↓</span>
              </a>
              <a
                className="button button-secondary"
                href={profile.resume}
                download="Bryan-Solares-CV.pdf"
                type="application/pdf"
                aria-label="Descargar CV de Bryan Solares en PDF"
              >
                Descargar CV <span aria-hidden="true">↘</span>
              </a>
            </div>
          </div>

          <div className="authorization-slip" aria-label="Ciclo de autorización de un pago">
            <div className="slip-header">
              <span>AUTHORIZATION / 000184</span>
              <span className="status"><i /> TRACE ACTIVE</span>
            </div>
            <p className="slip-question">¿Qué ocurre entre tocar la tarjeta y recibir una respuesta?</p>
            <ol className="authorization-flow">
              <li><span>01</span><strong>RECEIVE</strong><small>La intención entra una vez.</small><i /></li>
              <li><span>02</span><strong>VALIDATE</strong><small>Reglas, BIN, monto, antifraude.</small><i /></li>
              <li><span>03</span><strong>AUTHORIZE</strong><small>El ecosistema de pagos responde.</small><i /></li>
              <li><span>04</span><strong>COMMIT</strong><small>Consistencia antes que velocidad aparente.</small><i /></li>
              <li><span>05</span><strong>OBSERVE</strong><small>Cada decisión deja una traza.</small></li>
            </ol>
            <div className="slip-footer">
              <span>ISO 8583 / PCI-DSS</span>
              <strong>APPROVED <b>00</b></strong>
            </div>
          </div>
        </section>

        <section className="impact-strip" aria-label="Impacto profesional y principios">
          {impact.map((item) => (
            <div key={item.label}>
              <strong>{item.value}</strong>
              <span>{item.label}</span>
            </div>
          ))}
        </section>

        <section className="section expertise-section" id="especialidad">
          <div className="section-heading">
            <p className="section-index">01 / ESPECIALIDAD</p>
            <h2>Profundidad técnica.<br /><span>Visión de sistema.</span></h2>
            <p>El backend no termina cuando responde la API. Importan la operación, el costo, el cumplimiento y lo que ocurre cuando algo falla.</p>
          </div>
          <div className="expertise-grid">
            {expertise.map((item) => (
              <article className="expertise-card" key={item.id}>
                <div className="card-number">{item.id}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <ul className="tag-list" aria-label={`Tecnologías de ${item.title}`}>
                  {item.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="proyectos">
          <div className="section-heading light-heading">
            <p className="section-index">02 / PROYECTOS & SISTEMAS</p>
            <h2>Impacto que llega<br /><span>a producción.</span></h2>
            <p>Una selección de iniciativas profesionales donde arquitectura, ejecución y resultado de negocio tuvieron que avanzar juntos.</p>
          </div>

          <div className="projects-list">
            {projects.map((project, index) => (
              <article className="project-card" key={project.title}>
                <div className="project-count">0{index + 1}</div>
                <div className="project-main">
                  <p className="project-eyebrow">{project.eyebrow}</p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <ul className="project-tags" aria-label={`Tecnologías de ${project.title}`}>
                    {project.tags.map((tag) => <li key={tag}>{tag}</li>)}
                  </ul>
                </div>
                <div className="project-result">
                  <span>RESULTADO</span>
                  <strong>{project.result}</strong>
                </div>
              </article>
            ))}
          </div>

          <a className="github-panel" href={profile.github} target="_blank" rel="noopener noreferrer">
            <div>
              <span className="github-label">SIDE PROJECTS / OPEN SOURCE</span>
              <h3>El resto se construye en público.</h3>
              <p>Experimentos, utilidades y proyectos personales viven en GitHub.</p>
            </div>
            <span className="github-arrow" aria-hidden="true">↗</span>
          </a>
        </section>

        <section className="section experience-section" id="experiencia">
          <div className="section-heading">
            <p className="section-index">03 / EXPERIENCIA</p>
            <h2>De escribir código<br />a liderar <span>decisiones.</span></h2>
          </div>
          <div className="timeline">
            {experience.map((item) => (
              <article className="timeline-row" key={item.period}>
                <p className="timeline-period">{item.period}</p>
                <div>
                  <h3>{item.role}</h3>
                  <p className="timeline-company">{item.company}</p>
                </div>
                <p className="timeline-description">{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section credentials-section">
          <div className="credentials-copy">
            <p className="section-index">04 / CREDENCIALES</p>
            <h2>Fundamentos validados.<br /><span>Aprendizaje continuo.</span></h2>
            <p>Certificaciones que respaldan experiencia práctica diseñando y operando soluciones cloud-native.</p>
          </div>
          <div className="cert-list">
            {certifications.map((cert) => (
              <div key={cert.name}>
                <span>{cert.year}</span>
                <strong>{cert.name}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="contact-section" id="contacto">
          <div className="contact-intro">
            <p className="section-index">05 / CONTACTO</p>
            <h2>Los sistemas difíciles merecen conversaciones claras.</h2>
          </div>
          <div className="contact-action">
            <p>Disponible para conversar sobre sistemas de pagos, plataformas cloud y oportunidades senior.</p>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              Conectar en LinkedIn <Arrow />
            </a>
            <span>GUATEMALA · UTC−6 · RESPUESTA HUMANA</span>
          </div>
        </section>
      </main>

      <footer>
        <div className="footer-brand">
          <span className="brand-mark">BS</span>
          <span>BRYAN SOLARES<br />SENIOR BACKEND ENGINEER</span>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub <Arrow /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
          <a
            href={profile.resume}
            download="Bryan-Solares-CV.pdf"
            type="application/pdf"
            aria-label="Descargar CV de Bryan Solares en PDF"
          >
            CV <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p>Calma bajo carga.<br />Claridad bajo presión.</p>
      </footer>
    </>
  );
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

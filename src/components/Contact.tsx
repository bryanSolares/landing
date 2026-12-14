import { profile } from "../content";
import type { Dictionary } from "../i18n/types";

export function Contact({ t }: { t: Dictionary }) {
  return (
    <section className="contact-section" id="contacto">
      <div className="container contact-grid">
        <div>
          <p className="section-index label">{t.contact.index}</p>
          <h2>{t.contact.title}</h2>
        </div>
        <div className="contact-action">
          <p>{t.contact.body}</p>
          <a
            className="contact-link"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.contact.cta} <span aria-hidden="true">↗</span>
          </a>
          <p className="label contact-status">
            <span className="status-dot" aria-hidden="true" />
            {t.contact.footnote}
          </p>
        </div>
      </div>
    </section>
  );
}

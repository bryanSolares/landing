import { profile } from "../content";
import type { Dictionary } from "../i18n/types";

export function SiteFooter({ t }: { t: Dictionary }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <span className="brand-mark">BS</span>
          <span className="label">{t.hero.eyebrow}</span>
        </div>
        <div className="footer-links">
          <a href={profile.github} target="_blank" rel="noopener noreferrer">
            GitHub <span aria-hidden="true">↗</span>
          </a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <a
            href={t.cv.href}
            download={t.cv.filename}
            type="application/pdf"
            aria-label={t.hero.ctaCvAria}
          >
            {t.footer.cv} <span aria-hidden="true">↓</span>
          </a>
        </div>
        <p className="label">{t.footer.tagline}</p>
      </div>
    </footer>
  );
}

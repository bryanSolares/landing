import { profile } from "../content";
import type { Dictionary } from "../i18n/types";
import { LocaleControl } from "./LocaleControl";
import { ThemeControl } from "./ThemeControl";

export function SiteHeader({
  t,
  onToggleLocale,
}: {
  t: Dictionary;
  onToggleLocale: () => void;
}) {
  return (
    <header className="site-header">
      <div className="container site-header-inner">
        <a className="brand" href="#inicio" aria-label={t.a11y.home}>
          <span className="brand-mark">BS</span>
          <span className="brand-role">{t.brandRole}</span>
        </a>
        <nav className="desktop-nav" aria-label={t.a11y.nav}>
          <a href="#especialidad">{t.nav.expertise}</a>
          <a href="#proyectos">{t.nav.projects}</a>
          <a href="#experiencia">{t.nav.experience}</a>
        </nav>
        <div className="header-actions">
          <LocaleControl t={t} onToggle={onToggleLocale} />
          <ThemeControl t={t} />
          <a
            className="button button-secondary header-cta"
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.nav.talk} <span aria-hidden="true">↗</span>
          </a>
        </div>
      </div>
    </header>
  );
}

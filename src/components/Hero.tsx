import type { Dictionary } from "../i18n/types";
import { TraceWaterfall } from "./TraceWaterfall";

export function Hero({ t }: { t: Dictionary }) {
  const [name, role] = t.hero.eyebrow.split(" · ");
  return (
    <section className="hero container" id="inicio">
      <div className="hero-copy">
        <p className="eyebrow">
          {name}
          {role ? <span> · {role}</span> : null}
        </p>
        <h1>
          {t.hero.headline} <span>{t.hero.headlineAccent}</span>
        </h1>
        <p className="hero-intro">{t.hero.intro}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="#proyectos">
            {t.hero.ctaWork} <span aria-hidden="true">↓</span>
          </a>
          <a
            className="button button-secondary"
            href={t.cv.href}
            download={t.cv.filename}
            type="application/pdf"
            aria-label={t.hero.ctaCvAria}
          >
            {t.hero.ctaCv} <span aria-hidden="true">↘</span>
          </a>
        </div>
      </div>
      <div className="hero-trace">
        <TraceWaterfall t={t} />
      </div>
    </section>
  );
}

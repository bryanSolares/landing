import type { Dictionary } from "../i18n/types";

export function ImpactStrip({ t }: { t: Dictionary }) {
  return (
    <section className="impact-strip" aria-label={t.impactAria}>
      <div className="container impact-grid">
        {t.impact.map((item) => (
          <div className="impact-cell" key={item.label}>
            <strong className="num">{item.value}</strong>
            <span className="label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

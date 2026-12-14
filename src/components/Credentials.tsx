import type { Dictionary } from "../i18n/types";
import { SectionHeading } from "./SectionHeading";

export function Credentials({ t }: { t: Dictionary }) {
  return (
    <section className="section container credentials-section">
      <SectionHeading heading={t.credentials.heading} />
      <div className="rows">
        {t.credentials.items.map((cert) => {
          const [year, status] = cert.year.split(" · ");
          return (
            <div className="row credential-row" key={cert.name}>
              <p className="label num">
                {year}{" "}
                {status ? <span className="chip">{status}</span> : null}
              </p>
              <strong>{cert.name}</strong>
            </div>
          );
        })}
      </div>
    </section>
  );
}

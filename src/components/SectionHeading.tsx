import type { SectionHeading as Heading } from "../i18n/types";

export function SectionHeading({ heading }: { heading: Heading }) {
  return (
    <div className="section-heading">
      <p className="section-index label">{heading.index}</p>
      <div>
        <h2>
          {heading.title} <span>{heading.accent}</span>
        </h2>
        {heading.lead ? <p className="section-lead">{heading.lead}</p> : null}
      </div>
    </div>
  );
}

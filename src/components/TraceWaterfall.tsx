import { useEffect, useState, type CSSProperties } from "react";
import type { Dictionary } from "../i18n/types";
import { WALL_MS, authorizeTrace, slowestSpanId, spanBox, traceClock } from "../trace";

const TICKS = [0, 100, 200, 300, 400];

function prefersReducedMotion(): boolean {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function TraceWaterfall({ t }: { t: Dictionary }) {
  const trace = authorizeTrace;
  const slowest = slowestSpanId(trace.spans);
  const [reduced] = useState(prefersReducedMotion);
  const [run, setRun] = useState(0);
  const [clock, setClock] = useState(reduced ? trace.total : 0);
  const done = reduced || clock >= trace.total;

  useEffect(() => {
    if (reduced) return;
    const startedAt = performance.now();
    let raf = 0;
    const frame = (now: number) => {
      const value = traceClock(now - startedAt, WALL_MS, trace.total);
      setClock(value);
      if (value < trace.total) raf = requestAnimationFrame(frame);
    };
    raf = requestAnimationFrame(frame);
    return () => cancelAnimationFrame(raf);
  }, [run, reduced, trace.total]);

  const replay = () => {
    setClock(reduced ? trace.total : 0);
    setRun((n) => n + 1);
  };

  const animated = !reduced;

  return (
    <figure className="trace" aria-label={t.trace.caption}>
      <header className="trace-head">
        <span className="trace-route">
          {trace.method} {trace.route}
        </span>
        <span className="trace-clock num" aria-hidden="true">
          {String(clock).padStart(3, "0")} ms
        </span>
      </header>

      <div className="trace-axis" aria-hidden="true">
        <div className="trace-axis-track">
          {TICKS.map((tick) => (
            <span
              key={tick}
              className="label trace-tick"
              style={{ "--l": `${(tick / trace.total) * 100}%` } as CSSProperties}
            >
              {tick}
            </span>
          ))}
        </div>
      </div>

      <div className="trace-body">
        <div className="trace-plot" aria-hidden="true">
          <div className="trace-plot-inner">
            {TICKS.map((tick) => (
              <span
                key={tick}
                className="trace-grid"
                style={{ "--l": `${(tick / trace.total) * 100}%` } as CSSProperties}
              />
            ))}
            {animated ? <span key={run} className="trace-cursor" /> : null}
          </div>
        </div>

        <ol className="trace-spans" key={run}>
          {trace.spans.map((span) => {
            const { left, width } = spanBox(span, trace.total);
            const style = {
              "--l": `${left}%`,
              "--w": `${width}%`,
              "--delay": `${Math.round((span.start / trace.total) * WALL_MS)}ms`,
              "--span-dur": `${Math.round((span.duration / trace.total) * WALL_MS)}ms`,
            } as CSSProperties;
            const isSlowest = span.id === slowest;
            return (
              <li
                key={span.id}
                className="trace-span"
                data-kind={span.kind}
                data-depth={span.depth}
                data-slowest={isSlowest || undefined}
              >
                <span className="sr-only">{`${span.name} — ${span.detail} — ${span.duration} ms`}</span>
                <div className="trace-label" style={{ "--depth": span.depth } as CSSProperties} aria-hidden="true">
                  <span className="trace-name">{span.name}</span>
                  {span.depth === 1 ? <span className="label trace-detail">{span.detail}</span> : null}
                </div>
                <div className="trace-track" style={style} aria-hidden="true">
                  <span className={animated ? "trace-bar is-animated" : "trace-bar"} />
                  {isSlowest ? (
                    <span className={animated ? "label trace-flag is-animated" : "label trace-flag"}>◆<span className="trace-flag-text"> {t.trace.slowest}</span></span>
                  ) : null}
                </div>
                <span className="trace-ms num" aria-hidden="true">
                  {span.duration} ms
                </span>
              </li>
            );
          })}
        </ol>
      </div>

      <footer className="trace-foot">
        {done ? (
          <p role="status" className="trace-status">
            <span className="trace-dot" aria-hidden="true" />
            <span className="num">
              {trace.status} · {trace.result} · {trace.total} ms
            </span>
            <span className="trace-approved">{t.trace.approved}</span>
          </p>
        ) : (
          <p role="status" className="trace-status" />
        )}
        {reduced ? null : (
          <button type="button" className="button button-secondary trace-replay" onClick={replay}>
            {t.trace.replay}
          </button>
        )}
      </footer>
    </figure>
  );
}

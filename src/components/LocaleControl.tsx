import type { Dictionary, Locale } from "../i18n/types";

const OPTIONS: Locale[] = ["es", "en"];

export function LocaleControl({
  t,
  onToggle,
}: {
  t: Dictionary;
  onToggle: () => void;
}) {
  return (
    <button
      className="locale-control"
      type="button"
      onClick={onToggle}
      aria-label={`${t.language.switchTo} (ES · EN)`}
      lang={t.locale === "es" ? "en" : "es"}
    >
      {OPTIONS.map((locale, i) => (
        <span key={locale} aria-hidden="true">
          {i > 0 && <span className="locale-sep"> · </span>}
          <span className={locale === t.locale ? "locale-active" : undefined}>
            {locale.toUpperCase()}
          </span>
        </span>
      ))}
    </button>
  );
}

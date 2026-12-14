import { useEffect, useState } from "react";
import type { Dictionary } from "../i18n/types";
import {
  applyTheme,
  readThemePreference,
  saveThemePreference,
  type ThemePreference,
} from "../theme";

export function ThemeControl({ t }: { t: Dictionary }) {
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

  const label = t.theme[preference];

  return (
    <button
      className="theme-control"
      type="button"
      onClick={cycleTheme}
      aria-label={t.theme.current(label)}
      title={t.theme.hint}
    >
      <span className="theme-indicator" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

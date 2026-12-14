export type ThemePreference = "system" | "dark" | "light";

export const THEME_COLORS = { dark: "#161922", light: "#f5f5f5" } as const;

export function applyTheme(preference: ThemePreference): void {
  const root = document.documentElement;
  if (preference === "system") {
    root.removeAttribute("data-theme");
  } else {
    root.dataset.theme = preference;
  }

  const resolvedTheme =
    preference === "system"
      ? window.matchMedia("(prefers-color-scheme: light)").matches
        ? "light"
        : "dark"
      : preference;
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", THEME_COLORS[resolvedTheme]);
}

export function readThemePreference(): ThemePreference {
  try {
    const savedPreference = window.localStorage.getItem("theme");
    return savedPreference === "dark" || savedPreference === "light"
      ? savedPreference
      : "system";
  } catch {
    return "system";
  }
}

export function saveThemePreference(preference: ThemePreference): void {
  try {
    if (preference === "system") {
      window.localStorage.removeItem("theme");
    } else {
      window.localStorage.setItem("theme", preference);
    }
  } catch {
    // The selected theme still applies for the current page session.
  }
}

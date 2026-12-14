import { readSavedLocale, resolveLocale } from "./i18n/locale";

try {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme === "dark" || savedTheme === "light") {
    document.documentElement.dataset.theme = savedTheme;
  }
} catch {
  // The CSS system preference remains the source of truth.
}

document.documentElement.lang = resolveLocale(
  readSavedLocale(),
  navigator.languages,
);

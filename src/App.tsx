import { useEffect, useState } from "react";
import { BoltHello } from "./components/bolt/BoltHello";
import { Contact } from "./components/Contact";
import { Credentials } from "./components/Credentials";
import { Experience } from "./components/Experience";
import { Expertise } from "./components/Expertise";
import { Hero } from "./components/Hero";
import { ImpactStrip } from "./components/ImpactStrip";
import { Projects } from "./components/Projects";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { dictionaries } from "./i18n/dictionaries";
import { applyLocale, readSavedLocale, resolveLocale, saveLocale } from "./i18n/locale";
import type { Locale } from "./i18n/types";

export function App() {
  const [locale, setLocale] = useState<Locale>(() =>
    resolveLocale(readSavedLocale(), navigator.languages),
  );
  const t = dictionaries[locale];

  useEffect(() => {
    applyLocale(t);
  }, [t]);

  const toggleLocale = () => {
    const next: Locale = locale === "es" ? "en" : "es";
    setLocale(next);
    saveLocale(next);
  };

  return (
    <>
      <a className="skip-link" href="#contenido">
        {t.a11y.skip}
      </a>
      <SiteHeader t={t} onToggleLocale={toggleLocale} />
      <main id="contenido">
        <Hero t={t} />
        <ImpactStrip t={t} />
        <Expertise t={t} />
        <Projects t={t} />
        <Experience t={t} />
        <Credentials t={t} />
        <Contact t={t} />
      </main>
      <SiteFooter t={t} />
      <BoltHello t={t} />
    </>
  );
}

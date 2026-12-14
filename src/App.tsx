import { Contact } from "./components/Contact";
import { Credentials } from "./components/Credentials";
import { Experience } from "./components/Experience";
import { Expertise } from "./components/Expertise";
import { Hero } from "./components/Hero";
import { ImpactStrip } from "./components/ImpactStrip";
import { Projects } from "./components/Projects";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { es } from "./i18n/es";

export function App() {
  const t = es;
  return (
    <>
      <a className="skip-link" href="#contenido">
        {t.a11y.skip}
      </a>
      <SiteHeader t={t} />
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
    </>
  );
}

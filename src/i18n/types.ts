export type Locale = "es" | "en";

export interface SectionHeading {
  index: string;
  title: string;
  accent: string;
  lead?: string;
}

export interface Dictionary {
  locale: Locale;
  meta: { title: string; description: string };
  a11y: {
    skip: string;
    home: string;
    nav: string;
    techOf: (name: string) => string;
  };
  nav: {
    expertise: string;
    projects: string;
    experience: string;
    talk: string;
  };
  brandRole: string;
  theme: {
    system: string;
    dark: string;
    light: string;
    current: (label: string) => string;
    hint: string;
  };
  language: { short: string; switchTo: string };
  hero: {
    eyebrow: string; // "Name · Role": Hero splits on " · "
    headline: string;
    headlineAccent: string;
    intro: string;
    ctaWork: string;
    ctaCv: string;
    ctaCvAria: string;
  };
  trace: { caption: string; replay: string; slowest: string; approved: string };
  impactAria: string;
  impact: { value: string; label: string }[];
  expertise: {
    heading: SectionHeading;
    items: { id: string; title: string; description: string; tags: string[] }[];
  };
  projects: {
    heading: SectionHeading;
    resultLabel: string;
    items: {
      eyebrow: string;
      title: string;
      summary: string;
      result: string;
      tags: string[];
    }[];
    github: { label: string; title: string; body: string };
  };
  experience: {
    heading: SectionHeading;
    items: {
      period: string;
      role: string;
      company: string;
      description: string;
    }[];
  };
  credentials: {
    heading: SectionHeading;
    items: { year: string; name: string }[]; // year may be "2026 · STATUS": Credentials splits on " · "
  };
  contact: {
    index: string;
    title: string;
    body: string;
    cta: string;
    footnote: string;
  };
  footer: { tagline: string; cv: string };
  cv: { href: string; filename: string };
  bolt: { hello: string };
}

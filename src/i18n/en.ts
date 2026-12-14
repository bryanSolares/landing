import type { Dictionary } from "./types";

export const en: Dictionary = {
  locale: "en",
  meta: {
    title: "Bryan Solares — Senior Backend Engineer",
    description:
      "Bryan Solares, Senior Backend Engineer. Calm under load for payment systems, distributed architectures and AWS.",
  },
  a11y: {
    skip: "Skip to content",
    home: "Bryan Solares, home",
    nav: "Main navigation",
    techOf: (name) => `Technologies for ${name}`,
  },
  nav: {
    expertise: "Expertise",
    projects: "Projects",
    experience: "Experience",
    talk: "Let's talk",
  },
  brandRole: "Critical systems · Guatemala / UTC−6",
  theme: {
    system: "System",
    dark: "Dark",
    light: "Light",
    current: (label) => `Current theme: ${label}. Change theme`,
    hint: "Cycle between system, dark and light themes",
  },
  language: { short: "EN", switchTo: "Cambiar a español" },
  hero: {
    eyebrow: "Bryan Solares · Senior Backend Engineer",
    headline: "Calm",
    headlineAccent: "under load.",
    intro:
      "I design payment platforms and distributed architectures on AWS for the moment concurrency spikes, a dependency fails and the system still has to respond.",
    ctaWork: "See featured work",
    ctaCv: "Download CV",
    ctaCvAria: "Download Bryan Solares's CV as PDF",
  },
  trace: {
    caption: "Trace of a payment authorization",
    replay: "Replay trace",
    slowest: "slowest",
    approved: "Approved",
  },
  impactAria: "Professional impact and principles",
  impact: [
    { value: "5+", label: "years building backends" },
    { value: "80%", label: "cost reduction" },
    { value: "L2/L3", label: "payment certifications" },
    { value: "24/7", label: "mission-critical systems" },
  ],
  expertise: {
    heading: {
      index: "01 / EXPERTISE",
      title: "Technical depth.",
      accent: "System vision.",
      lead: "Backend work does not end when the API responds. Operations, cost, compliance and failure behavior matter.",
    },
    items: [
      {
        id: "01",
        title: "Backend & Architecture",
        description:
          "High-concurrency APIs, microservices and distributed systems designed to evolve without sacrificing reliability.",
        tags: [
          "Node.js",
          "TypeScript",
          "REST APIs",
          "Clean Architecture",
          "SOLID",
        ],
      },
      {
        id: "02",
        title: "Payments & Fintech",
        description:
          "End-to-end payment and authentication flows where consistency, idempotency, reconciliation and security are properties of the system.",
        tags: ["ISO 8583", "PCI-DSS", "3-D Secure", "CyberSource", "Neonet"],
      },
      {
        id: "03",
        title: "Cloud & Platform",
        description:
          "AWS architectures built for availability, automation, operational efficiency and time-to-market.",
        tags: ["AWS", "Serverless", "Docker", "Kubernetes", "CI/CD"],
      },
      {
        id: "04",
        title: "Reliability",
        description:
          "Observability and resilience designed in from the start, to understand, protect and recover systems in production.",
        tags: ["Tracing", "Metrics", "Circuit breakers", "Retries", "Testing"],
      },
    ],
  },
  projects: {
    heading: {
      index: "02 / PROJECTS & SYSTEMS",
      title: "Impact that reaches",
      accent: "production.",
      lead: "A selection of professional initiatives where architecture, execution and business results had to move together.",
    },
    resultLabel: "RESULT",
    items: [
      {
        eyebrow: "PAYMENTS · CONTACTLESS",
        title: "Tap-to-Phone end-to-end",
        summary:
          "I led a contactless payment solution from architecture design to production, with tokenization and secure handling of cryptographic keys.",
        result: "PCI-DSS compliance and ISO 8583 interoperability",
        tags: ["Node.js", "AWS", "PCI-DSS", "ISO 8583"],
      },
      {
        eyebrow: "PUBLIC API · PRODUCT",
        title: "Payment Links API",
        summary:
          "I designed and published a payments API that gives external customers a secure, scalable integration that is easy to adopt.",
        result: "New integration channel for external customers",
        tags: ["REST API", "Security", "Idempotency", "Observability"],
      },
      {
        eyebrow: "CHECKOUT · PAYMENT GATEWAYS",
        title: "Card payments with 3-D Secure",
        summary:
          "Payment integrations with CyberSource and Neonet covering the full transaction lifecycle, EMV 3DS authentication, tokenization, webhooks and reconciliation.",
        result: "Certified flows running in production",
        tags: ["CyberSource", "Neonet", "EMV 3DS", "Tokenization"],
      },
      {
        eyebrow: "CLOUD · EFFICIENCY",
        title: "Operational optimization",
        summary:
          "I integrated an alternative provider and AWS services to maintain service continuity without adding unnecessary complexity for the business.",
        result: "80% lower costs on internal services",
        tags: ["AWS", "Architecture", "Resilience", "FinOps"],
      },
    ],
    github: {
      label: "SIDE PROJECTS / OPEN SOURCE",
      title: "The rest is built in public.",
      body: "Experiments, utilities and personal projects live on GitHub.",
    },
  },
  experience: {
    heading: {
      index: "03 / EXPERIENCE",
      title: "From writing code",
      accent: "to leading decisions.",
    },
    items: [
      {
        period: "2024 — NOW",
        role: "Senior Backend Engineer",
        company: "Paggo · Payments fintech",
        description:
          "Own low-latency financial transaction APIs and flows end to end, from processor certifications to observability and resilience in production.",
      },
      {
        period: "JAN 2026 — NOW",
        role: "Backend Engineer · Payment Integrations",
        company: "Consulting · Independent projects",
        description:
          "Designed and implemented card payment flows with CyberSource and Neonet: authorization, capture, void, reversal, 3-D Secure, tokenization, idempotency, webhooks and transaction reconciliation.",
      },
      {
        period: "2022 — 2024",
        role: "Project Analyst & AWS Architect",
        company: "Claro Centroamérica",
        description:
          "Designed AWS solutions and led regional automation projects, coordinating vendors, internal teams and regulators.",
      },
      {
        period: "2018 — 2022",
        role: "Analyst / Developer",
        company: "Compumundo S.A.",
        description:
          "Modernized backends with Node.js and TypeScript, built CRM integrations and worked directly with clients across the full solution lifecycle.",
      },
    ],
  },
  credentials: {
    heading: {
      index: "04 / CREDENTIALS",
      title: "Validated fundamentals.",
      accent: "Continuous learning.",
      lead: "Certifications backing hands-on experience designing and operating cloud-native solutions.",
    },
    items: [
      { year: "2024", name: "AWS Certified Developer — Associate" },
      { year: "2023", name: "AWS Certified Solutions Architect — Associate" },
      {
        year: "2026 · IN PROGRESS",
        name: "AWS Certified Solutions Architect — Professional",
      },
    ],
  },
  contact: {
    index: "05 / CONTACT",
    title: "Hard systems deserve clear conversations.",
    body: "Open to conversations about payment systems, cloud platforms and senior roles.",
    cta: "Connect on LinkedIn",
    footnote: "GUATEMALA · UTC−6 · HUMAN REPLY",
  },
  footer: {
    tagline: "Calm under load. Clarity under pressure.",
    cv: "CV",
  },
  cv: {
    href: "./Bryan-Solares-CV-en.pdf",
    filename: "Bryan-Solares-CV-en.pdf",
  },
  bolt: { hello: "Hi, I'm Bolt" },
};

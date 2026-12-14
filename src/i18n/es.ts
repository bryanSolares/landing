import type { Dictionary } from "./types";

export const es: Dictionary = {
  locale: "es",
  meta: {
    title: "Bryan Solares — Senior Backend Engineer",
    description:
      "Bryan Solares, Senior Backend Engineer. Calma bajo carga para sistemas de pagos, arquitecturas distribuidas y AWS.",
  },
  a11y: {
    skip: "Ir al contenido",
    home: "Bryan Solares, inicio",
    nav: "Navegación principal",
    techOf: (name) => `Tecnologías de ${name}`,
  },
  nav: {
    expertise: "Especialidad",
    projects: "Proyectos",
    experience: "Experiencia",
    talk: "Hablemos",
  },
  brandRole: "Sistemas críticos · Guatemala / UTC−6",
  theme: {
    system: "Sistema",
    dark: "Oscuro",
    light: "Claro",
    current: (label) => `Tema actual: ${label}. Cambiar tema`,
    hint: "Alternar entre tema del sistema, oscuro y claro",
  },
  language: { short: "ES", switchTo: "Switch to English" },
  hero: {
    eyebrow: "Bryan Solares · Senior Backend Engineer",
    headline: "Calma",
    headlineAccent: "bajo carga.",
    intro:
      "Diseño plataformas de pagos y arquitecturas distribuidas sobre AWS para el momento en que la concurrencia aumenta, una dependencia falla y el sistema debe seguir respondiendo.",
    ctaWork: "Ver trabajo destacado",
    ctaCv: "Descargar CV",
    ctaCvAria: "Descargar CV de Bryan Solares en PDF",
  },
  trace: {
    caption: "Traza de una autorización de pago",
    replay: "Repetir traza",
    slowest: "más lento",
    approved: "Aprobada",
  },
  impactAria: "Impacto profesional y principios",
  impact: [
    { value: "5+", label: "años construyendo backend" },
    { value: "80%", label: "reducción de costos" },
    { value: "L2/L3", label: "certificaciones de pagos" },
    { value: "24/7", label: "sistemas de misión crítica" },
  ],
  expertise: {
    heading: {
      index: "01 / ESPECIALIDAD",
      title: "Profundidad técnica.",
      accent: "Visión de sistema.",
      lead: "El backend no termina cuando responde la API. Importan la operación, el costo, el cumplimiento y lo que ocurre cuando algo falla.",
    },
    items: [
      {
        id: "01",
        title: "Backend & Arquitectura",
        description:
          "APIs de alta concurrencia, microservicios y sistemas distribuidos diseñados para evolucionar sin sacrificar confiabilidad.",
        tags: ["Node.js", "TypeScript", "REST APIs", "Clean Architecture", "SOLID"],
      },
      {
        id: "02",
        title: "Pagos & Fintech",
        description:
          "Flujos de cobro y autenticación end-to-end con consistencia, idempotencia, conciliación y seguridad como propiedades del sistema.",
        tags: ["ISO 8583", "PCI-DSS", "3-D Secure", "CyberSource", "Neonet"],
      },
      {
        id: "03",
        title: "Cloud & Plataforma",
        description:
          "Arquitecturas AWS orientadas a disponibilidad, automatización, eficiencia operativa y time-to-market.",
        tags: ["AWS", "Serverless", "Docker", "Kubernetes", "CI/CD"],
      },
      {
        id: "04",
        title: "Confiabilidad",
        description:
          "Observabilidad y resiliencia incorporadas desde el diseño para entender, proteger y recuperar sistemas en producción.",
        tags: ["Tracing", "Métricas", "Circuit breakers", "Retries", "Testing"],
      },
    ],
  },
  projects: {
    heading: {
      index: "02 / PROYECTOS & SISTEMAS",
      title: "Impacto que llega",
      accent: "a producción.",
      lead: "Una selección de iniciativas profesionales donde arquitectura, ejecución y resultado de negocio tuvieron que avanzar juntos.",
    },
    resultLabel: "RESULTADO",
    items: [
      {
        eyebrow: "PAYMENTS · CONTACTLESS",
        title: "Tap-to-Phone end-to-end",
        summary:
          "Liderazgo desde el diseño arquitectónico hasta producción de una solución de pagos contactless, con tokenización y manejo seguro de claves criptográficas.",
        result: "Cumplimiento PCI-DSS e interoperabilidad ISO 8583",
        tags: ["Node.js", "AWS", "PCI-DSS", "ISO 8583"],
      },
      {
        eyebrow: "PUBLIC API · PRODUCT",
        title: "Payment Links API",
        summary:
          "Diseño y publicación de una API de pagos para habilitar integraciones externas seguras, escalables y fáciles de adoptar por clientes.",
        result: "Nuevo canal de integración para clientes externos",
        tags: ["REST API", "Security", "Idempotency", "Observability"],
      },
      {
        eyebrow: "CHECKOUT · PAYMENT GATEWAYS",
        title: "Cobros con 3-D Secure",
        summary:
          "Integraciones de cobro con CyberSource y Neonet, cubriendo el ciclo transaccional, autenticación EMV 3DS, tokenización, webhooks y conciliación.",
        result: "Flujos certificados y operando en producción",
        tags: ["CyberSource", "Neonet", "EMV 3DS", "Tokenization"],
      },
      {
        eyebrow: "CLOUD · EFFICIENCY",
        title: "Optimización operativa",
        summary:
          "Integración de un proveedor alternativo y servicios AWS para sostener la continuidad sin cargar complejidad innecesaria al negocio.",
        result: "80% menos costos en servicios internos",
        tags: ["AWS", "Architecture", "Resilience", "FinOps"],
      },
    ],
    github: {
      label: "SIDE PROJECTS / OPEN SOURCE",
      title: "El resto se construye en público.",
      body: "Experimentos, utilidades y proyectos personales viven en GitHub.",
    },
  },
  experience: {
    heading: {
      index: "03 / EXPERIENCIA",
      title: "De escribir código",
      accent: "a liderar decisiones.",
    },
    items: [
      {
        period: "2024 — HOY",
        role: "Senior Backend Engineer",
        company: "Paggo · Fintech de pagos",
        description:
          "Ownership técnico de APIs y flujos de transacciones financieras de baja latencia, desde certificaciones con procesadores hasta observabilidad y resiliencia en producción.",
      },
      {
        period: "ENE 2026 — HOY",
        role: "Backend Engineer · Integraciones de Pagos",
        company: "Consultoría · Proyectos independientes",
        description:
          "Diseño e implementación de cobros con CyberSource y Neonet: autorización, captura, anulación, reverso, 3-D Secure, tokenización, idempotencia, webhooks y conciliación transaccional.",
      },
      {
        period: "2022 — 2024",
        role: "Analista de Proyectos & Arquitecto AWS",
        company: "Claro Centroamérica",
        description:
          "Diseño de soluciones AWS y dirección de proyectos regionales de automatización, coordinando proveedores, áreas internas y entes reguladores.",
      },
      {
        period: "2018 — 2022",
        role: "Analista / Desarrollador",
        company: "Compumundo S.A.",
        description:
          "Modernización de backends con Node.js y TypeScript, integraciones con CRM y acompañamiento directo al cliente durante todo el ciclo de solución.",
      },
    ],
  },
  credentials: {
    heading: {
      index: "04 / CREDENCIALES",
      title: "Fundamentos validados.",
      accent: "Aprendizaje continuo.",
      lead: "Certificaciones que respaldan experiencia práctica diseñando y operando soluciones cloud-native.",
    },
    items: [
      { year: "2024", name: "AWS Certified Developer — Associate" },
      { year: "2023", name: "AWS Certified Solutions Architect — Associate" },
      {
        year: "2026 · EN PROCESO",
        name: "AWS Certified Solutions Architect — Professional",
      },
    ],
  },
  contact: {
    index: "05 / CONTACTO",
    title: "Los sistemas difíciles merecen conversaciones claras.",
    body: "Disponible para conversar sobre sistemas de pagos, plataformas cloud y oportunidades senior.",
    cta: "Conectar en LinkedIn",
    footnote: "GUATEMALA · UTC−6 · RESPUESTA HUMANA",
  },
  footer: {
    tagline: "Calma bajo carga. Claridad bajo presión.",
    cv: "CV",
  },
  cv: { href: "./Bryan-Solares-CV.pdf", filename: "Bryan-Solares-CV.pdf" },
  bolt: { hello: "Hola, soy Bolt" },
};

export const profile = {
  name: "Bryan Solares",
  role: "Senior Backend Engineer",
  location: "Guatemala · UTC−6",
  email: "bryanSolares@users.noreply.github.com",
  github: "https://github.com/bryanSolares",
  linkedin: "https://www.linkedin.com/in/bryan-solares",
  website: "https://bryan-solares-portfolio.solares-josue.workers.dev",
  resume: "./Bryan-Solares-CV.pdf",
};

export const impact = [
  { value: "5+", label: "años construyendo backend" },
  { value: "80%", label: "reducción de costos" },
  { value: "L2/L3", label: "certificaciones de pagos" },
  { value: "24/7", label: "sistemas de misión crítica" },
];

export const expertise = [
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
      "Flujos financieros end-to-end con consistencia, idempotencia, trazabilidad y seguridad como propiedades del sistema.",
    tags: ["ISO 8583", "PCI-DSS", "Tap-to-Phone", "Tokenización", "Antifraude"],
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
];

export const projects = [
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
    eyebrow: "CLOUD · EFFICIENCY",
    title: "Optimización operativa",
    summary:
      "Integración de un proveedor alternativo y servicios AWS para sostener la continuidad sin cargar complejidad innecesaria al negocio.",
    result: "80% menos costos en servicios internos",
    tags: ["AWS", "Architecture", "Resilience", "FinOps"],
  },
];

export const experience = [
  {
    period: "2024 — HOY",
    role: "Senior Backend Engineer",
    company: "Paggo · Fintech de pagos",
    description:
      "Ownership técnico de APIs y flujos de transacciones financieras de baja latencia, desde certificaciones con procesadores hasta observabilidad y resiliencia en producción.",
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
];

export const certifications = [
  { year: "2024", name: "AWS Certified Developer — Associate" },
  { year: "2023", name: "AWS Certified Solutions Architect — Associate" },
  { year: "EN CURSO", name: "Certified Kubernetes Administrator · CKA" },
  { year: "EN CURSO", name: "Certified Kubernetes Application Developer · CKAD" },
];

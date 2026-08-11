# Bryan Solares — Senior Backend Engineer

Portfolio profesional de Bryan Solares, Senior Backend Engineer especializado en plataformas de pagos, arquitecturas distribuidas y soluciones AWS de misión crítica.

La experiencia visual parte de una idea sencilla: **calma bajo carga**. En lugar de presentar el backend como una colección de tecnologías, la landing muestra cómo se toman decisiones cuando existen concurrencia, regulación, dependencias externas y fallos inevitables.

## Enfoque del producto

- Comunicar seniority mediante resultados, criterio técnico y ownership.
- Explicar sistemas complejos con una narrativa clara y verificable.
- Dar protagonismo a pagos, resiliencia, observabilidad y arquitectura cloud.
- Facilitar la actualización de experiencia, proyectos, certificaciones y CV.
- Mantener una entrega estática, rápida y compatible con GitHub Pages.

## Identidad visual

El sistema visual evita la estética genérica de dashboard tecnológico:

- **Saira Condensed** para una voz editorial directa y estructural.
- **Alegreya Sans** para lectura humana y cercana.
- **Azeret Mono** reservada para trazas, estados y detalles operativos.
- Una paleta de papel maíz, verde profundo, naranja cochinilla y chartreuse.
- Animaciones que representan el ciclo de autorización de un pago: recibir, validar, autorizar, confirmar y observar.
- Temas oscuro y claro coordinados con la preferencia del sistema y con selección manual persistente.

Las tipografías se distribuyen con el proyecto; la página no depende de Google Fonts ni de una conexión externa para conservar su identidad.

El tema sigue `prefers-color-scheme` de forma predeterminada, usando oscuro como fallback. El control del encabezado permite alternar entre sistema, oscuro y claro; una selección manual se conserva en el navegador.

## Stack

- React 19
- TypeScript
- Vite
- CSS responsive sin librerías de componentes
- ESLint y validación de tipos
- GitHub Actions y GitHub Pages

## Estructura relevante

```text
src/
├── content.ts       # Perfil, impacto, habilidades, proyectos y experiencia
├── main.tsx         # Estructura semántica y narrativa de la landing
└── styles.css       # Sistema visual, responsive y animaciones

public/
├── Bryan-Solares-CV.pdf
└── og.png           # Vista previa para redes sociales

.github/workflows/
└── deploy-pages.yml # Build y publicación automática
```

## Actualizar el contenido

La información profesional está centralizada en `src/content.ts`. Desde ahí se actualizan:

- datos de contacto y enlaces;
- métricas de impacto;
- áreas de especialidad;
- proyectos y sistemas destacados;
- experiencia profesional;
- certificaciones.

Los mensajes principales y la composición de las secciones viven en `src/main.tsx`.

Para actualizar el CV, reemplaza `public/Bryan-Solares-CV.pdf` conservando el mismo nombre. El enlace de descarga seguirá funcionando sin cambios adicionales.

## Desarrollo local

Requiere Node.js 24 o una versión compatible con las dependencias declaradas.

```bash
npm ci
npm run dev
```

La validación completa ejecuta lint, TypeScript y el build de producción:

```bash
npm test
```

## Despliegue

El workflow `deploy-pages.yml` construye el sitio y publica `dist/` cuando se envían cambios a `main`. También puede ejecutarse manualmente desde GitHub Actions.

Para activar la publicación por primera vez:

1. Abre **Settings → Pages** en el repositorio.
2. En **Build and deployment**, selecciona **GitHub Actions**.
3. Ejecuta el workflow o envía un cambio a `main`.

Vite utiliza rutas relativas, por lo que el build funciona tanto en un dominio de usuario como en una ruta de proyecto de GitHub Pages.

### Dominio personalizado

Para publicar en `bryan-solares-portfolio.solares-josue.workers.dev`, configura el dominio desde **Settings → Pages → Custom domain** y aplica los registros DNS indicados por GitHub.

## Principio de mantenimiento

Cada cambio debe reforzar una de estas tres ideas:

1. Confiabilidad antes que espectáculo.
2. Claridad antes que complejidad accidental.
3. Resultados demostrados antes que adjetivos.

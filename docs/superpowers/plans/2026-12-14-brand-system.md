# Brand system Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rehacer la identidad visual de la landing como "hermana de EGI" (tokens, tipografía, hero con traza, movimiento mecánico), bilingüe ES/EN, con Bolt oculto, CV en inglés y dependencias sin vulnerabilidades.

**Architecture:** Tokens de color con `light-dark()` en un único `tokens.css`; `main.tsx` se parte en componentes que reciben un `Dictionary` tipado (ES/EN); la traza del hero es un modelo de datos puro (`trace.ts`, testeado) más un componente que lo anima con CSS `steps()`. El fix de dependencias corre en paralelo en su propia rama/worktree y se integra al final.

**Tech Stack:** React 19, Vite 8, TypeScript 5.9, Vitest 5.1.1 (nuevo), `@fontsource-variable/inter` 5.3.0, `@fontsource-variable/geist-mono` 5.3.0, Chrome headless (assets y PDF), Cloudflare Workers (sin cambios).

**Spec:** `docs/superpowers/specs/2026-12-14-brand-system.md`

**Modelos:** implementación = Sonnet; revisiones por tarea, QA visual y Task 8 = Opus.

## Global Constraints

- CSP de `public/_headers` no cambia: `style-src 'self'` → **cero** `<style>` inline y cero atributos `style=` en `index.html`. Estilos dinámicos solo vía React `style={{"--x": …}}` (CSSOM, permitido).
- Ningún color hex/rgb literal en `src/styles/*.css` fuera de `src/styles/tokens.css` (test lo verifica). Transparencias con `color-mix(in srgb, var(--token) N%, transparent)`.
- Tipografía: solo `"Inter Variable"` y `"Geist Mono Variable"`. Texto mono ≥ `0.75rem` (12px). Títulos `font-weight: 600`, sentence case (sin `text-transform: uppercase` en h1–h3).
- Prohibido: `rotate()`/`skew()`, `box-shadow` desplazado sin blur, `-webkit-text-stroke`, pseudo-elemento watermark, easing con rebote. Transiciones hover ≤ 160ms.
- `prefers-reduced-motion: reduce` → todo en estado final, sin animación.
- EGI y MonckyLabs **no** se nombran en la UI ni en el texto público.
- Commits convencionales como en el repo (`feat(brand): …`, `fix(deps): …`), terminando con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. No `push`, no merge a `main`.
- `npm test` (lint + unit + security + build) verde al final de cada tarea.

## Review Focus

1. Idiomas del navegador como `es-GT`, `en-US`, `pt-BR`, o `localStorage` inválido/inaccesible → `es-GT`→es, `en-US`→en, `pt-BR`→es (por defecto); valor guardado `"fr"` se ignora; `localStorage` que lanza no rompe. (Task 4, `locale.test.ts`)
2. Usuario con movimiento reducido → la traza aparece completa (412 ms, APPROVED) sin animar. (Task 3, `traceClock(_, 0, 412) === 412`)
3. Konami con Caps Lock (`"B"`, `"A"`) o tras teclas previas → dispara igual; con modificadores no. (Task 5, `konami.test.ts`)
4. Diccionario EN incompleto o desalineado con ES (otro número de proyectos, ids distintos) → el test falla antes de publicar. (Task 4, `dictionaries.test.ts`)
5. Ámbar claro sobre superficies claras y texto secundario en ambos temas → AA ≥ 4.5. (Task 1, `tokens.test.ts`)

---

### Task S (paralela): Seguridad de dependencias

Corre en un **worktree aislado**, rama `fix/deps-security` creada desde `main` (no desde `feat/brand-system`). Independiente del resto.

**Files:** Modify `package.json`, `package-lock.json`

Estado actual (`npm audit`): 18 vulnerabilidades (1 critical `cross-spawn`, 10 high, 7 moderate), todas con fix sin semver-major: `typescript-eslint` → 8.76.0, `wrangler` → ≥ 4.173.1, `vite` (launch-editor) y transitivas (`brace-expansion`, `cross-spawn`, `js-yaml`, `source-map-js`, `zod`) vía `npm audit fix`.

- [ ] **Step 1:** `git switch -c fix/deps-security main && npm ci`
- [ ] **Step 2:** Subir directos manteniendo el estilo de pin exacto del repo: `npm install -D typescript-eslint@8.76.0 wrangler@<última 4.x ≥ 4.173.1>`; `npm install -D vite@^<última 8.x>`.
- [ ] **Step 3:** `npm audit fix` (sin `--force`).
- [ ] **Step 4:** Run `npm audit` → Expected: `found 0 vulnerabilities`. Si queda alguna sin fix no-major, documentarla en el mensaje de commit y reportarla; no usar `--force`.
- [ ] **Step 5:** Run `npm test` → Expected: lint, security check y build OK.
- [ ] **Step 6:** Commit `fix(deps): resolve npm audit vulnerabilities`.

---

### Task 1: Fundaciones — tokens, fuentes, Vitest, tema

**Files:**
- Create: `src/styles/tokens.css`, `src/styles/base.css`, `src/styles/tokens.test.ts`, `src/theme.ts`
- Modify: `package.json`, `src/main.tsx` (imports de fuentes/CSS; lógica de tema → `src/theme.ts`), `index.html:7,12`
- Keep for now: `src/styles.css` (se borra en Task 2)

**Interfaces:**
- Produces (`src/theme.ts`): `type ThemePreference = "system" | "dark" | "light"`; `THEME_COLORS: { dark: "#161922"; light: "#f5f5f5" }`; `applyTheme(p: ThemePreference): void`; `readThemePreference(): ThemePreference`; `saveThemePreference(p: ThemePreference): void` (misma conducta que hoy en `main.tsx`, `localStorage` key `"theme"`).
- Produces (CSS custom properties, usadas por todas las tareas): ver tabla.

`src/styles/tokens.css` — un único bloque, sin duplicar temas:

```css
:root { color-scheme: light dark; }
:root[data-theme="light"] { color-scheme: light; }
:root[data-theme="dark"]  { color-scheme: dark; }
```

| token | claro | oscuro |
|---|---|---|
| `--background` | `#f5f5f5` | `#161922` |
| `--elevated` | `#ffffff` | `#1d212d` |
| `--muted` | `#e9e9e9` | `#242834` |
| `--foreground` | `#121317` | `#ffffff` |
| `--muted-foreground` | `#5a6070` | `#9fa4b3` |
| `--border` | `#e0e0e2` | `#2c3140` |
| `--border-strong` | `#c9c9cf` | `#3a4052` |
| `--control-border` | `#7b8190` | `#737a90` |
| `--brand` | `#7a5f1f` | `#ffd778` |
| `--brand-wash` | `#f3ead2` | `#3a321c` |
| `--select` | `#3f5ecc` | `#7190f9` |
| `--select-wash` | `#edf1fe` | `#1f3274` |
| `--ok` | `#11724a` | `#50e7a7` |
| `--db` | `#136c88` | `#72d9fb` |
| `--bad` | `#b03539` | `#f28084` |
| `--on-accent` | `#ffffff` | `#161922` |

Cada uno como `--x: light-dark(<claro>, <oscuro>);` (formato exacto: el test lo parsea). Además: `--ring: var(--select)`, `--radius: 0.5rem`, `--font-sans: "Inter Variable", Inter, system-ui, sans-serif`, `--font-mono: "Geist Mono Variable", ui-monospace, "SF Mono", Menlo, monospace`.
Escala: `--text-xs: 0.75rem; --text-sm: 0.875rem; --text-base: 1.0625rem; --text-lg: 1.25rem; --text-xl: clamp(1.375rem, 1.8vw, 1.75rem); --text-2xl: clamp(2.25rem, 4.6vw, 3.75rem); --text-display: clamp(3rem, 8.4vw, 6.75rem)`.
Espacio: `--space-1..10` = `4 8 12 16 24 32 48 64 96 128` px (en rem). Movimiento: `--dur-fast: 120ms; --dur: 160ms; --ease: cubic-bezier(0.2, 0, 0, 1)`.

`base.css`: reset, `body { background: var(--background); color: var(--foreground); font: 400 var(--text-base)/1.6 var(--font-sans); font-feature-settings: "cv11", "ss01"; }`, `:focus-visible { outline: 2px solid var(--ring); outline-offset: 3px; }`, `::selection` en `--brand-wash`, `.container { width: min(100% - 3rem, 1200px); margin-inline: auto; }`, `.label` (mono, `--text-xs`, `letter-spacing: 0.04em`, `--muted-foreground`), `.num { font-variant-numeric: tabular-nums; }`, skip-link, bloque `prefers-reduced-motion` global.

- [ ] **Step 1: Instalar.** `npm uninstall @fontsource/alegreya-sans @fontsource/azeret-mono @fontsource/saira-condensed && npm install @fontsource-variable/inter@5.3.0 @fontsource-variable/geist-mono@5.3.0 && npm install -D vitest@5.1.1`. Scripts: `"test:unit": "vitest run"`, `"test": "npm run lint && npm run test:unit && npm run security:check && npm run build"`.

- [ ] **Step 2: Test que falla** — `src/styles/tokens.test.ts` (lee CSS con `node:fs`, `import.meta.dirname`):

```ts
// parseTokens(css) → Record<name, { light: string; dark: string }> con /--([\w-]+):\s*light-dark\((#[0-9a-f]{6}),\s*(#[0-9a-f]{6})\)/gi
// contrast(a, b) = WCAG 2.x relative luminance ratio
it.each([
  ["foreground", "background"], ["foreground", "elevated"],
  ["muted-foreground", "background"], ["muted-foreground", "elevated"],
  ["brand", "background"], ["brand", "elevated"], ["brand", "brand-wash"],
  ["select", "background"], ["select", "elevated"],
  ["ok", "elevated"], ["db", "elevated"],
])("%s on %s ≥ 4.5 in light and dark", (fg, bg) => { /* expect(contrast(...)).toBeGreaterThanOrEqual(4.5) para light y dark */ });
it("on-accent on brand ≥ 4.5", …);
it("control-border on background ≥ 3", …);
it("no literal colors outside tokens.css", () => {
  // cada src/styles/*.css salvo tokens.css: expect(css).not.toMatch(/#[0-9a-f]{3,8}\b|rgba?\(/i)
});
```

- [ ] **Step 3:** Run `npx vitest run src/styles/tokens.test.ts` → Expected: FAIL (`tokens.css` no existe).
- [ ] **Step 4:** Crear `tokens.css`, `base.css`, `src/theme.ts` (mover de `main.tsx`, `THEME_COLORS` en `applyTheme`); `main.tsx` importa `@fontsource-variable/inter/index.css`, `@fontsource-variable/geist-mono/index.css`, `./styles/tokens.css`, `./styles/base.css` (y aún `./styles.css`). `index.html`: `theme-color` → `#161922`, `mask-icon color` → `#7a5f1f`.
- [ ] **Step 5:** Run `npx vitest run` → PASS. Run `npm test` → PASS (la UI puede verse rota hasta Task 2; es esperado).
- [ ] **Step 6:** Commit `feat(brand): add EGI-sister tokens, typography and unit tests`.

---

### Task 2: Componentes y restyling de secciones (solo ES)

**Files:**
- Create: `src/App.tsx`, `src/i18n/types.ts`, `src/i18n/es.ts`, `src/components/{SiteHeader,ThemeControl,SectionHeading,Hero,ImpactStrip,Expertise,Projects,Experience,Credentials,Contact,SiteFooter}.tsx`, `src/styles/layout.css`, `src/styles/sections.css`
- Modify: `src/main.tsx` (solo bootstrap: fuentes, CSS, `createRoot(...).render(<StrictMode><App /></StrictMode>)`), `src/content.ts` (queda solo `profile = { github, linkedin, website }`), `scripts/security-check.mjs` (escanear `README.md`, `index.html` y **todo** `src/**/*.{ts,tsx}` con `readdir(..., { recursive: true })`)
- Delete: `src/styles.css`

**Interfaces — Produces** `src/i18n/types.ts` (contrato para Tasks 3–5):

```ts
export type Locale = "es" | "en";
export interface SectionHeading { index: string; title: string; accent: string; lead?: string }
export interface Dictionary {
  locale: Locale;
  meta: { title: string; description: string };
  a11y: { skip: string; home: string; nav: string; techOf: (name: string) => string };
  nav: { expertise: string; projects: string; experience: string; talk: string };
  brandRole: string;
  theme: { system: string; dark: string; light: string; current: (label: string) => string; hint: string };
  language: { short: string; switchTo: string };          // Task 4
  hero: { eyebrow: string; headline: string; headlineAccent: string; intro: string; ctaWork: string; ctaCv: string; ctaCvAria: string };
  trace: { caption: string; replay: string; slowest: string; approved: string };   // Task 3
  impactAria: string;
  impact: { value: string; label: string }[];
  expertise: { heading: SectionHeading; items: { id: string; title: string; description: string; tags: string[] }[] };
  projects: { heading: SectionHeading; resultLabel: string; items: { eyebrow: string; title: string; summary: string; result: string; tags: string[] }[]; github: { label: string; title: string; body: string } };
  experience: { heading: SectionHeading; items: { period: string; role: string; company: string; description: string }[] };
  credentials: { heading: SectionHeading; items: { year: string; name: string }[] };
  contact: { index: string; title: string; body: string; cta: string; footnote: string };
  footer: { tagline: string; cv: string };
  cv: { href: string; filename: string };
  bolt: { hello: string };                                 // Task 5
}
```

Todos los componentes: `export function X({ t }: { t: Dictionary }): JSX.Element`. `App` usa `es` fijo en esta tarea. `es.ts` mueve los textos actuales sin cambiar contenido; los títulos partidos (`<br/><span>`) pasan a `title` + `accent` (ej. `{ title: "Profundidad técnica.", accent: "Visión de sistema." }`). `hero`: eyebrow `"Bryan Solares · Senior Backend Engineer"`, headline `"Calma"`, headlineAccent `"bajo carga."`. `trace`: `{ caption: "Traza de una autorización de pago", replay: "Repetir traza", slowest: "más lento", approved: "Aprobada" }`. `bolt.hello`: `"Hola, soy Bolt"`. `language`: `{ short: "ES", switchTo: "Switch to English" }`. `cv`: `{ href: "./Bryan-Solares-CV.pdf", filename: "Bryan-Solares-CV.pdf" }`.

**Decisiones visuales** (todas con tokens de Task 1):
- **Header:** altura 4.5rem, borde inferior `--border`. Marca: monograma `BS` en caja 2.25rem, `border: 1px solid var(--border-strong)`, radio `--radius`, mono 600, color `--brand`. Nav: `--text-sm` Inter 500, hover = color `--foreground` + subrayado 1px `--brand` (scaleX, `--dur`). CTA "Hablemos" = botón secundario.
- **Botones:** alto 2.75rem, radio `--radius`, Inter 500 `--text-sm`, sin mayúsculas. Primario: fondo `--foreground`, texto `--background`. Secundario: borde `--control-border`. Hover: solo cambio de fondo/borde (`--dur-fast`), sin desplazamiento.
- **Hero:** grid `1.1fr 0.9fr`, padding vertical `--space-9`. Eyebrow: Inter 600 `--text-lg` `--foreground` + rol en `--muted-foreground`. h1 `--text-display`, `line-height: 1`, `letter-spacing: -0.035em`; `headlineAccent` en `--brand`. Intro `--text-lg`, `max-width: 34rem`, `--muted-foreground`. Columna derecha: `<div className="hero-trace" />` vacío (Task 3 lo llena).
- **Impact:** fila de 4 celdas sobre `--background` con `border-block: 1px solid var(--border)` y divisores verticales; valor Inter 600 `--text-2xl` `.num` en `--brand`; label `.label`.
- **SectionHeading:** grid `index | título+lead`; index `.label` en `--brand`; h2 `--text-2xl`, `line-height: 1.05`, `letter-spacing: -0.025em`; `accent` en `--muted-foreground` (bloque nuevo de línea).
- **Expertise:** grid 2×2 con hairlines (`gap: 1px; background: var(--border)` y tarjetas `--background`); número `.label` `--brand`; h3 `--text-xl`; tags mono `--text-xs`, `border: 1px solid var(--border)`, radio 4px.
- **Projects:** sección con fondo `--elevated` y `border-block: 1px solid var(--border)`; filas `index | main | result`; resultado: `.label` + valor Inter 600 `--text-lg` con `border-left: 2px solid var(--brand)` y `padding-left: --space-4`. Panel GitHub: fila con borde `--border`, flecha que se mueve 4px en hover.
- **Experience / Credentials:** filas con hairlines `--border`; periodo/año `.label .num`; certificación "EN PROCESO" como chip `--brand-wash`/`--brand`.
- **Contact:** fondo `--background`, h2 `--text-2xl`; enlace grande Inter 600 `--text-xl` con subrayado `--border-strong` → `--brand` en hover; indicador "disponible" punto `--ok` con `animation: blink 2s steps(2, end) infinite`.
- **Footer:** `border-top: 1px solid var(--border)`, `.label`, enlaces hover `--foreground`.
- Responsive: mismos cortes que hoy (`1050px`, `760px`), una columna en móvil, h1 `clamp(2.75rem, 13vw, 4rem)`.
- Print: mantener reglas actuales adaptadas a tokens.

- [ ] **Step 1:** Crear `types.ts`, `es.ts`, `content.ts` reducido; ampliar `security-check.mjs` al escaneo recursivo de `src`.
- [ ] **Step 2:** Crear componentes + `App.tsx`; `main.tsx` solo bootstrap; borrar `styles.css`; crear `layout.css` y `sections.css`.
- [ ] **Step 3:** Run `npm test` → PASS (el test de "no literal colors" cubre los CSS nuevos).
- [ ] **Step 4: Verificación visual.** `npm run build && npx vite preview --host 127.0.0.1 --port 4173` (background) y capturas con Chrome headless: `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars --window-size=1440,5200 --screenshot=<scratchpad>/t2-desk-light.png http://127.0.0.1:4173/` y lo mismo con `--force-dark-mode` y con `--window-size=390,7000`. Revisar las 4 imágenes: sin restos del naranja/verde, sin rotaciones, texto legible. Detener el preview.
- [ ] **Step 5:** Commit `feat(brand): split landing into components and restyle sections`.

---

### Task 3: Hero — traza tipo EGI

**Files:**
- Create: `src/trace.ts`, `src/trace.test.ts`, `src/components/TraceWaterfall.tsx`, `src/styles/trace.css`
- Modify: `src/components/Hero.tsx` (render `<TraceWaterfall t={t} />` en `.hero-trace`), `src/main.tsx` (import `trace.css`)

**Interfaces:**
- Consumes: `Dictionary["trace"]`.
- Produces (`src/trace.ts`):

```ts
export type SpanKind = "code" | "db" | "external" | "queue";
export interface Span { id: string; name: string; detail: string; kind: SpanKind; depth: 0 | 1; start: number; duration: number }
export interface Trace { method: "POST"; route: string; status: 200; result: string; total: number; spans: Span[] }
export const WALL_MS = 2400;
export const TICK_MS = 4;
export const authorizeTrace: Trace;
export function spanBox(span: Span, total: number): { left: number; width: number }; // % ; width mínimo 0.8
export function slowestSpanId(spans: Span[]): string;   // depth 1, mayor duration, empate → el primero
export function traceClock(elapsedMs: number, wallMs: number, total: number, tickMs?: number): number;
// = total si wallMs <= 0 o elapsed >= wallMs; si no floor((elapsed / wallMs * total) / tickMs) * tickMs, clamp [0, total]
```

`authorizeTrace` (valores exactos; `route: "/payments/authorize"`, `result: "APPROVED 00"`, `total: 412`):

| id | name | detail | kind | depth | start | duration |
|---|---|---|---|---|---|---|
| receive | `PaymentsController.authorize` | `POST /payments/authorize` | code | 0 | 0 | 412 |
| idempotency | `idempotency` | `SELECT idempotency_keys` | db | 1 | 6 | 9 |
| validate | `validate` | `amount · BIN · installments` | code | 1 | 15 | 18 |
| risk | `risk.score` | `antifraud` | external | 1 | 33 | 64 |
| authorize | `acquirer.authorize` | `ISO 8583 · 0100 → 0110` | external | 1 | 97 | 238 |
| commit | `commit` | `INSERT transactions` | db | 1 | 335 | 41 |
| emit | `emit` | `payment.authorized → SQS` | queue | 1 | 376 | 22 |
| respond | `respond` | `200 OK` | code | 1 | 398 | 14 |

- [ ] **Step 1: Test que falla** — `src/trace.test.ts`:

```ts
expect(spanBox(byId("authorize"), 412)).toEqual({ left: expect.closeTo(23.544, 2), width: expect.closeTo(57.767, 2) });
expect(spanBox({ ...byId("idempotency"), duration: 1 }, 412).width).toBe(0.8);
expect(slowestSpanId(authorizeTrace.spans)).toBe("authorize");
expect(traceClock(0, 2400, 412)).toBe(0);
expect(traceClock(1200, 2400, 412)).toBe(204);
expect(traceClock(2399, 2400, 412)).toBe(408);
expect(traceClock(9999, 2400, 412)).toBe(412);
expect(traceClock(0, 0, 412)).toBe(412);            // reduced motion
// invariantes: todo span termina ≤ total; el span depth 0 cubre [0, total]; los depth 1 no se solapan y están ordenados por start
```

- [ ] **Step 2:** Run `npx vitest run src/trace.test.ts` → FAIL (módulo no existe).
- [ ] **Step 3:** Implementar `src/trace.ts`.
- [ ] **Step 4:** Run `npx vitest run src/trace.test.ts` → PASS.
- [ ] **Step 5: Componente** `TraceWaterfall({ t }: { t: Dictionary })`:
  - `<figure className="trace" aria-label={t.trace.caption}>`; cabecera mono: `POST /payments/authorize` + reloj `{clock} ms` (`.num`, `aria-hidden`), ancho fijo 3 dígitos (`padStart(3, "0")`).
  - Escala de tiempo: marcas en 0/100/200/300/400 ms (hairlines `--border`, labels `.label`).
  - `<ol>` de spans: columna label (name Inter 500 `--text-sm` + detail `.label`, sangría `depth × 0.75rem`) | pista con barra (`style={{ "--l": left%, "--w": width%, "--delay": ms, "--dur": ms }}`; delay/dur = `start|duration / total × WALL_MS`) | `{duration} ms` `.num`. Cada `<li>` lleva texto accesible completo: `"{name} — {detail} — {duration} ms"`.
  - Color por kind: code `color-mix(in srgb, var(--muted-foreground) 55%, transparent)`, db `--db`, external `--select`, queue `--ok`; depth 0 `--border-strong` (barra fina 2px); el span de `slowestSpanId` → `--brand` + marca `◆ {t.trace.slowest}`.
  - Animación: barras `transform-origin: left; animation: trace-grow var(--dur) linear var(--delay) both` (scaleX 0→1); cursor vertical 1px `--brand` sobre la pista, `animation: trace-cursor 2400ms steps(103, end) both` (left 0 → 100%); reloj con `requestAnimationFrame` + `traceClock`, se detiene en `total`.
  - Al terminar: pie `<p role="status">` con punto `--ok` + `200 · {result} · 412 ms` y `{t.trace.approved}`; botón `{t.trace.replay}` (secundario, pequeño) que remonta la traza (`key` incremental).
  - Movimiento reducido (`matchMedia("(prefers-reduced-motion: reduce)")`): `wallMs = 0`, sin clases de animación, pie visible desde el inicio.
  - Superficie: `--elevated`, `border: 1px solid var(--border)`, `--radius`; sin sombras desplazadas.
  - Móvil (≤760px): ocultar columna `detail`, label 6.5rem.
- [ ] **Step 6:** Run `npm test` → PASS. Capturas como en Task 2 Step 4 (desktop claro/oscuro, móvil) tomadas con `--virtual-time-budget=4000` para ver el estado final.
- [ ] **Step 7:** Commit `feat(brand): add EGI-style trace waterfall hero`.

> **CHECKPOINT DE USUARIO:** tras Task 3, Opus revisa las capturas, levanta `npm run dev` y presenta preview (claro/oscuro/móvil) al usuario. **No continuar a Task 4 sin su aprobación.**

---

### Task 4: Bilingüe ES/EN

**Files:**
- Create: `src/i18n/en.ts`, `src/i18n/locale.ts`, `src/i18n/locale.test.ts`, `src/i18n/dictionaries.test.ts`, `src/components/LocaleControl.tsx`
- Modify: `src/App.tsx` (estado de idioma), `src/components/SiteHeader.tsx` (añadir `LocaleControl` junto a `ThemeControl`), `src/components/ThemeControl.tsx` (labels desde `t.theme`), `src/theme-init.ts` (fijar `lang` antes del render)

**Interfaces:**
- Consumes: `Dictionary`, `Locale` (Task 2).
- Produces (`src/i18n/locale.ts`):

```ts
export const LOCALE_KEY = "locale";
export const dictionaries: Record<Locale, Dictionary>;
export function resolveLocale(saved: string | null, languages: readonly string[]): Locale;
// saved válido ("es"|"en") gana; si no, primer idioma cuyo subtag primario sea es|en; si no, "es"
export function readSavedLocale(): string | null;      // try/catch → null
export function saveLocale(locale: Locale): void;      // try/catch silencioso
export function applyLocale(t: Dictionary): void;      // <html lang>, document.title, meta[name=description]
```

- [ ] **Step 1: Tests que fallan.**

```ts
// locale.test.ts
expect(resolveLocale(null, ["es-GT", "en"])).toBe("es");
expect(resolveLocale(null, ["en-US", "es"])).toBe("en");
expect(resolveLocale(null, ["pt-BR", "fr"])).toBe("es");
expect(resolveLocale(null, ["pt-BR", "en-GB"])).toBe("en");
expect(resolveLocale("fr", ["en-US"])).toBe("en");
expect(resolveLocale("es", ["en-US"])).toBe("es");
expect(resolveLocale(null, [])).toBe("es");
// readSavedLocale con globalThis.localStorage stub que lanza → null (vi.stubGlobal)

// dictionaries.test.ts — para es y en:
// mismas longitudes de impact/expertise.items/projects.items/experience.items/credentials.items;
// mismos expertise ids; misma tags por índice; mismos impact.value;
// en.cv = { href: "./Bryan-Solares-CV-en.pdf", filename: "Bryan-Solares-CV-en.pdf" };
// ningún string vacío (recorrido recursivo).
```

- [ ] **Step 2:** Run `npx vitest run src/i18n` → FAIL.
- [ ] **Step 3: `en.ts`** — traducción del usuario-tono "español sobrio" a inglés sobrio: primera persona, frases cortas, sin adornos; nombres técnicos intactos. Fijos: headline `"Calm"` + accent `"under load."`; `meta.title` `"Bryan Solares — Senior Backend Engineer"`; periodos `"2024 — NOW"`, `"JAN 2026 — NOW"`; cert `"2026 · IN PROGRESS"`; `language: { short: "EN", switchTo: "Cambiar a español" }`; `theme: { system: "System", dark: "Dark", light: "Light", … }`; `trace: { caption: "Trace of a payment authorization", replay: "Replay trace", slowest: "slowest", approved: "Approved" }`; `bolt.hello: "Hi, I'm Bolt"`.
- [ ] **Step 4:** `locale.ts`; `LocaleControl({ t, onToggle }: { t: Dictionary; onToggle: () => void })` — botón mono `ES · EN` con el activo en `--foreground` y el otro en `--muted-foreground`, `aria-label={t.language.switchTo}`, mismo alto que `ThemeControl`. `App`: `useState<Locale>(() => resolveLocale(readSavedLocale(), navigator.languages))`, `useEffect(() => applyLocale(t))`, toggle guarda con `saveLocale`. `theme-init.ts`: además de tema, `document.documentElement.lang = resolveLocale(...)`.
- [ ] **Step 5:** Run `npm test` → PASS. Captura desktop oscuro en EN (cambiar idioma con `--lang=en-US` en Chrome headless) y revisar que no quedan textos en español.
- [ ] **Step 6:** Commit `feat(i18n): add English version and language switch`.

---

### Task 5: Bolt (easter egg Konami)

**Files:**
- Create: `src/components/bolt/Bolt.tsx` (copia de `/Users/paggodev/Documents/paggo-projects/egi/packages/dashboard/src/app/mascot/Bolt.tsx`, commit `976a030`, sin cambios salvo imports), `src/components/bolt/konami.ts`, `src/components/bolt/konami.test.ts`, `src/components/bolt/BoltHello.tsx`, `src/styles/bolt.css`
- Modify: `src/App.tsx` (montar `<BoltHello t={t} />`), `src/main.tsx` (import `bolt.css`)

**Interfaces:**
- Consumes: `t.bolt.hello`; tokens `--background --foreground --brand --db --muted-foreground --ok` (mismos nombres que EGI → Bolt funciona sin cambios).
- Produces: `konami(keys: string[]): boolean`; `useKonami(onKonami: () => void): void` (copiados de `egi/.../mascot/easter.ts`, sin `isAnniversary`); `BoltHello({ t }: { t: Dictionary })`.

- [ ] **Step 1: Test que falla** — `konami.test.ts`:

```ts
const K = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight"];
expect(konami([...K, "b", "a"])).toBe(true);
expect(konami([...K, "B", "A"])).toBe(true);             // Caps Lock
expect(konami(["x", "Enter", ...K, "b", "a"])).toBe(true);
expect(konami([...K, "a", "b"])).toBe(false);
expect(konami(K)).toBe(false);
```

- [ ] **Step 2:** Run `npx vitest run src/components/bolt` → FAIL.
- [ ] **Step 3:** Copiar `Bolt.tsx` y `konami.ts`; `BoltHello`: al dispararse muestra 3000ms un toast `position: fixed; right/bottom: var(--space-5)`, `role="status"`, `<Bolt pose="wave" size={56} />` + `t.bolt.hello`, superficie `--elevated`, borde `--border`, radio `--radius`. `bolt.css` = reglas `.bolt*` y keyframes de `egi/.../styles.css:1076-1096` (sin `.mascot-*`), adaptando `.bolt-hello` a fixed.
- [ ] **Step 4:** Run `npm test` → PASS.
- [ ] **Step 5:** Commit `feat(brand): hide Bolt behind the Konami code`.

---

### Task 6: Assets de marca

**Files:**
- Modify: `public/favicon.svg`, `public/favicon-32x32.png`, `public/apple-touch-icon.png`, `public/favicon.ico`, `public/og.png`, `README.md` (badges)
- Create: `scripts/og/og.html`

- [ ] **Step 1: favicon.svg** — fondo `rect rx=13 fill="#161922"`; quitar el paralelogramo naranja rotado; las dos rutas de letras `B` y `S` existentes con `fill="#ffd778"`.
- [ ] **Step 2: PNG/ICO** — render del SVG con Chrome headless (`--window-size=32,32` y `180,180`, `--default-background-color=00000000`) → `favicon-32x32.png`, `apple-touch-icon.png`; `favicon.ico` con `sips -s format ico` desde el PNG 32; si `sips` no soporta ICO, Pillow en un venv del scratchpad. Verificar con `file public/favicon*`.
- [ ] **Step 3: og.png 1200×630** — `scripts/og/og.html` estático (sin JS) que importa las fuentes desde `node_modules/@fontsource-variable/*/files/*latin-wght-normal.woff2` y usa los valores del tema oscuro: fondo `#161922`, eyebrow `Bryan Solares · Senior Backend Engineer` (Inter 600), titular `Calma` + `bajo carga.` (ámbar `#ffd778`), y una mini traza de 4 barras (validate/risk/acquirer en ámbar/commit) con `412 ms · APPROVED 00` en Geist Mono. Render: Chrome `--headless=new --window-size=1200,630 --screenshot=public/og.png file://…/scripts/og/og.html`. Verificar `file public/og.png` → `1200 x 630`.
- [ ] **Step 4: README** — badges: Portfolio `FFD778` con `labelColor=161922`; LinkedIn/GitHub `161922`.
- [ ] **Step 5:** Run `npm test` → PASS. Ver `public/og.png` y el favicon con el Read tool.
- [ ] **Step 6:** Commit `feat(brand): refresh favicon, social image and badges`.

---

### Task 7: CV en inglés

**Files:**
- Create: `scripts/cv/cv-en.html`, `public/Bryan-Solares-CV-en.pdf`
- Modify: `public/_headers`, `scripts/security-check.mjs`

- [ ] **Step 1: Test que falla (security check).** En `security-check.mjs`: iterar `["public/Bryan-Solares-CV.pdf", "public/Bryan-Solares-CV-en.pdf"]` con las mismas comprobaciones (firma `%PDF-`, sin `unsafePdfFeatures`) y exigir en `_headers` `Content-Disposition: attachment; filename="Bryan-Solares-CV-en.pdf"`. Run `npm run security:check` → Expected: FAIL (falta el PDF y el header).
- [ ] **Step 2: `cv-en.html`** — traducción fiel de `pdftotext -layout public/Bryan-Solares-CV.pdf -` (mismo orden: header, Professional Profile, Professional Experience con Responsibilities/Key achievements, Technical Skills y resto), tono sobrio, nombres técnicos intactos, mismos enlaces (portfolio, linkedin.com/in/bryan-solares, github.com/bryanSolares) y **ningún** dato de contacto que no esté en el PDF ES. Estilo imitando el ES: Helvetica/Arial, `@page { size: Letter; margin: 0.55in 0.6in; }`, nombre centrado 20pt bold, secciones en mayúsculas 10.5pt con regla inferior, cuerpo 9.5pt. Sin JS.
- [ ] **Step 3:** Render `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --no-pdf-header-footer --print-to-pdf=public/Bryan-Solares-CV-en.pdf file://$PWD/scripts/cv/cv-en.html`. Run `pdfinfo public/Bryan-Solares-CV-en.pdf` → Expected: `Pages: 2`, `Page size: 612 x 792`. Si son 3 páginas, ajustar tamaños/márgenes y re-renderizar.
- [ ] **Step 4:** Añadir a `_headers` el bloque `/Bryan-Solares-CV-en.pdf` con el mismo `Cache-Control` y `Content-Disposition` del ES.
- [ ] **Step 5:** Run `npm test` → PASS. `pdftotext -layout public/Bryan-Solares-CV-en.pdf - | head -60` y revisar.
- [ ] **Step 6:** Commit `feat(cv): add English resume`.

---

### Task 8: Integración y QA (Opus)

- [ ] **Step 1:** `git merge fix/deps-security` en `feat/brand-system`; si `package-lock.json` choca: tomar el `package.json` combinado y regenerar con `npm install`. Run `npm audit` → `found 0 vulnerabilities`.
- [ ] **Step 2:** Run `npm test` → PASS. `grep -c 'style=' dist/index.html` → `0`.
- [ ] **Step 3:** Matriz de capturas: {1440, 390} × {claro, oscuro} × {es, en}, estado final de la traza. Revisión contra Global Constraints y spec (1–9).
- [ ] **Step 4:** Revisión de rama completa (`superpowers:requesting-code-review`), corregir hallazgos.
- [ ] **Step 5:** Presentar al usuario: capturas, resumen, y pedir decisión de merge/PR (`superpowers:finishing-a-development-branch`).

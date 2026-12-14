# Brand system de la landing — especificación

Aprobada por el usuario el 2026-12-14 (alcance + decisiones abiertas 1:A, 2:hacer CV EN, 3:traducción por Claude con revisión).

## Perfil de marca (test de personalidad)

- **Metáfora:** *mecanismo visible* — un reloj de fondo transparente: la página enseña cómo funciona un sistema por dentro.
- **Rasgos:** observador (lee la señal antes de actuar) · preciso (oficio, cada pieza en su lugar) · sereno (cabina oscura, control).
- **Anti-rasgos:** eslogan gritado · decoración sin función · saturación de color.
- Movimiento: *mecánica precisa*. Humor: *guiño oculto*. Familia visual: *hermana de EGI*. EGI/MonckyLabs: **no se muestran** (solo se hereda la estética). Idioma: **bilingüe ES/EN**.

## Requisitos

1. **Paleta = tokens de EGI** (`egi/packages/dashboard/src/app/styles.css`, mismos nombres shadcn), claro y oscuro, AA verificado por test. Un solo acento de marca: ámbar. Cero hex sueltos fuera de `tokens.css` (salvo `theme-color` en TS y assets).
2. **Tipografía:** Inter Variable (texto y títulos, 600, sentence case) + Geist Mono Variable (datos/labels, mínimo 12px). Se eliminan Saira Condensed, Alegreya Sans y Azeret Mono.
3. **Hero con traza tipo EGI:** waterfall de `POST /payments/authorize` (receive → idempotency → validate → antifraude → ISO 8583 adquirente → commit → emit → respond), ms por span, cursor que avanza en ticks, cierre `200 · APPROVED 00 · 412 ms`. El span más lento en ámbar (semántica EGI: ámbar = lento). Reemplaza el "authorization slip".
4. **Movimiento mecánico:** `steps()`/lineal, sin rebotes; hover ≤160ms; respeta `prefers-reduced-motion` (estado final inmediato).
5. **Limpieza:** fuera rotaciones, sombras offset, texto outline, watermark "PRODUCTION", perforaciones, bloques naranja/lima. Estructura de secciones intacta. Proyectos en superficie que sigue el tema; resultado como dato.
6. **Bilingüe ES/EN:** diccionarios tipados, selector junto al de tema, detección por `navigator.languages`, persistencia `localStorage`, `<html lang>`, `document.title` y meta description por idioma.
7. **Assets:** `theme-color`, favicon recoloreado, `og.png` 1200×630 nuevo, badges del README.
8. **Easter egg:** Bolt (mascota de EGI) aparece 3 s con el código Konami, sin mencionar EGI.
9. **CV en inglés:** `public/Bryan-Solares-CV-en.pdf`, Letter, 2 páginas, misma estructura que el PDF ES; enlazado en modo EN; mismos controles de seguridad que el ES.
10. **Seguridad de dependencias (en paralelo):** `npm audit` = 0 vulnerabilidades sin saltos de versión mayor.

## Fuera de alcance

Sección EGI, firma MonckyLabs visible, reescritura del contenido del CV, despliegue.

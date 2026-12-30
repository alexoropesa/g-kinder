# DESIGN.md — Luma Kinder Design System

> **Fuente Única de Verdad (Single Source of Truth)** para el sistema visual y arquitectónico de **Luma Kinder** (Landing Page de Programas de Aprendizaje Preescolar).
> Extraído de los tokens visuales y estructura funcional de `olea-wellness.framer.website`, adaptado al dominio educativo preescolar bajo las reglas globales de tipografía, accesibilidad, rendimiento y anti-slop.

---

## 1. Design Principles

1. **Calma Editorial y Luminosidad Natural**: Priorizar lienzos limpios (`#FFFFFF`, `#F3F2EE`), fotografía de luz natural sin velos oscuros agresivos y jerarquía tipográfica amplia sobre la decoración artificial.
2. **Separación por Espacio y Superficie (Zero Unnecessary Dividers)**: La jerarquía entre secciones y bloques se construye mediante contraste tonal de superficies (`#FFFFFF` ↔ `#F3F2EE` ↔ `#26322A`) y ritmo vertical generoso (`96px–120px`), nunca con líneas divisorias arbitrarias (`<hr>`, `border-t`, `border-b`) ni tarjetas anidadas dentro de tarjetas.
3. **Acción Única por Sección**: Cada bloque de la página responde a un objetivo comunicativo claro con una sola acción principal, evitando banners secundarios y micro-insignias redundantes.
4. **Ergonomía Nativa en Móvil (App Shell)**: En viewports `< 768px`, la experiencia adopta un shell nativo (header compacto, contenedor de scroll interno único, barra de pestañas inferior y modales tipo bottom sheet) con objetivos táctiles mínimos de `48×48px`.
5. **Rendimiento como Característica de Diseño**: Cero JavaScript innecesario, fuentes con `font-display: swap`, imágenes en WebP/AVIF con dimensiones explícitas (`CLS = 0`) y carga prioritaria del Hero (`LCP < 2.0s`).

---

## 2. Color Tokens

Todos los colores se definen como variables CSS en `src/styles/tokens.css` y se mapean al `@theme` de Tailwind CSS. **Prohibido hardcodear valores hexadecimales fuera de `tokens.css`.**

### 2.1 Surfaces & Backgrounds
| Token CSS | Valor Hex | Uso Semántico |
| :--- | :--- | :--- |
| `--color-canvas` | `#FFFFFF` | Lienzo principal, secciones claras y superficies elevadas |
| `--color-surface-warm` | `#F3F2EE` | Secciones alternadas (Programas, FAQ, Footer), tarjetas cálidas |
| `--color-surface-muted` | `#ECEBE6` | Superficies secundarias, pills inactivos, marca de agua editorial |
| `--color-surface-dark` | `#26322A` | Sección Testimonios (full-bleed), bento oscuro, panel metodológico 04 |
| `--color-surface-obsidian` | `#141714` | Respaldo estructural del Hero full-bleed antes de cargar media |

### 2.2 Text & Ink Hierarchy
| Token CSS | Valor Hex | Contraste aprox. | Uso Semántico |
| :--- | :--- | :--- | :--- |
| `--color-ink-primary` | `#1C1F1A` | `16.4:1` sobre `#FFFFFF` | Titulares (`H1–H3`), cifras KPI, texto principal |
| `--color-ink-secondary` | `#6B6E68` | `5.0:1` sobre `#FFFFFF` | Párrafos de cuerpo, subtítulos, etiquetas de apoyo |
| `--color-ink-muted` | `#A3A59F` | — | Metadatos secundarios solo sobre fondos oscuros o decorativos no críticos |
| `--color-ink-inverse` | `#FFFFFF` | `13.8:1` sobre `#26322A` | Texto principal sobre superficies oscuras y Hero |
| `--color-ink-inverse-muted` | `rgba(255, 255, 255, 0.72)` | `8.5:1` sobre `#26322A` | Subtítulos y metadatos sobre `#26322A` |

### 2.3 Brand Accents & Semantic States
| Token CSS | Valor Hex | Uso Semántico |
| :--- | :--- | :--- |
| `--color-accent-forest` | `#2D3B2E` | CTA primario, tabs activos, controles de acordeón abiertos, icono contenedor |
| `--color-accent-forest-hover` | `#222E23` | Estado hover de botones primarios `#2D3B2E` |
| `--color-accent-lime` | `#CEE29B` | Tarjeta KPI destacada, indicador activo sobre oscuro, comillas editoriales |
| `--color-accent-lime-soft` | `#E8EFD0` | Panel metodológico 03, tint suave de estado activo en tab bar móvil |
| `--color-accent-amber` | `#F2A33A` | Estrellas de valoración (`4.9/5`) y acentos cálidos puntuales |
| `--color-accent-coral` | `#D9604F` | Estado de error en formularios y alertas de validación |
| `--color-accent-coral-soft` | `#F9E1DC` | Fondo suave de banner de error en formularios |
| `--color-border-hairline` | `#E3E2DD` | Bordes permitidos en inputs de formulario, separadores internos de FAQ y marcos de iconos |
| `--color-success` | `#2D3B2E` | Confirmación de envío exitoso (sobre fondo `#E8EFD0`) |

---

## 3. Typography

### 3.1 Font Families (Approved Whitelist)
- **Display & Headings (`--font-heading`)**: `'DM Sans', sans-serif` — Pesos `300` (Light editorial, fiel al peso ligero de la referencia), `400`, `500`, `600`.
- **Body & UI (`--font-sans`)**: `'Inter', sans-serif` — Pesos `400`, `500`, `600` con `font-variant-numeric: tabular-nums` en métricas y horarios.

### 3.2 Type Scale & Hierarchy
| Rol | Familia | Tamaño Desktop | Tamaño Mobile | Peso | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero H1** | `DM Sans` | `64px` (`4rem`) | `36px` (`2.25rem`) | `300` | `1.06` | `-0.025em` |
| **Section H2** | `DM Sans` | `52px` (`3.25rem`) | `30px` (`1.875rem`) | `300` | `1.08` | `-0.02em` |
| **Card / Panel H3** | `DM Sans` | `32px` (`2rem`) | `24px` (`1.5rem`) | `300` | `1.18` | `-0.015em` |
| **FAQ Question** | `DM Sans` | `24px` (`1.5rem`) | `18px` (`1.125rem`) | `400` | `1.28` | `-0.01em` |
| **KPI Metric** | `DM Sans` | `56px` (`3.5rem`) | `40px` (`2.5rem`) | `300` | `1.0` | `-0.03em` |
| **Body Lead** | `Inter` | `17px` (`1.0625rem`) | `15px` (`0.9375rem`) | `400` | `1.55` | `0` |
| **Body Default** | `Inter` | `15px` (`0.9375rem`) | `14px` (`0.875rem`) | `400` | `1.55` | `0` |
| **Nav / Button** | `Inter` | `14px` (`0.875rem`) | `14px` (`0.875rem`) | `500` | `1.2` | `0` |
| **Micro / Tab Label** | `Inter` | `12px` (`0.75rem`) | `11px` (`0.6875rem`) | `500` | `1.2` | `0.04em` |

---

## 4. Spacing System

Escala basada en múltiplos de `4px` (`0.25rem`):

| Token | Valor | Uso Concreto |
| :--- | :--- | :--- |
| `--space-1` | `4px` | Micro-ajuste interno de iconos |
| `--space-2` | `8px` | Gap entre icono y texto, padding interno de cajas de flecha |
| `--space-3` | `12px` | Gap de pills, padding vertical de inputs |
| `--space-4` | `16px` | Gutter horizontal móvil, gap en listas compactas |
| `--space-6` | `24px` | Gutter bento grid (`24px`), padding de tarjetas móviles, gutter tablet |
| `--space-8` | `32px` | Padding interno de tarjetas desktop (`32px`), gutter horizontal desktop (`px-8`) |
| `--space-10` | `40px` | Padding de contenedor de formulario desktop |
| `--space-12` | `48px` | Separación entre encabezado de sección y contenido (`gap-12`) |
| `--space-16` | `64px` | Padding horizontal amplio en desktop (`xl:px-16`), separación de bloques |
| `--space-24` | `96px` | Padding vertical de sección en tablet/desktop (`py-24`) |
| `--space-30` | `120px` | Padding vertical editorial en desktop (`lg:py-[120px]`) |

### 4.1 Ley de Proximidad (Jerarquía de Espaciado Interno)
Para separar claramente lectura, agrupación semántica y acción en todos los componentes (y evitar colisiones de especificidad con `space-y-*` en Tailwind v4), se usa siempre `flex flex-col gap-*` con 4 niveles estrictos:
- **Micro-pareja (`4px – 8px`)**: Etiqueta + valor, título de característica + descripción, nombre de autor + cargo.
- **Bloque de lectura (`12px – 16px`)**: `H1/H2/H3` + subtítulo o párrafo introductorio, cita + comilla editorial.
- **Separación Lectura → Acción (`28px – 40px`)**: Espacio obligatorio entre el texto descriptivo y cualquier botón CTA primario (`mt-8 sm:mt-9` en Hero; `gap-8`/`gap-10` en tarjetas y formularios).
- **Separación entre grupos temáticos (`40px – 56px`)**: Encabezado de sección → grid/contenido, lista de pilares → bloque de dirección, bloque de rating → controles de carrusel.

---

## 5. Layout Rules & Responsive Behavior

### 5.1 Contenedor y Full-Bleed
- **Contenedor Interno Máximo**: `max-w-[1440px] mx-auto w-full` con padding horizontal adaptable `px-4 sm:px-6 lg:px-10 xl:px-16`.
- **Full-Bleed Breakouts**: Las secciones con fondo de color (`#F3F2EE`, `#26322A`) y la fotografía del Hero ocupan `w-full` (100% del viewport), mientras que su contenido interno respeta estrictamente el límite de `1440px`.

### 5.2 Breakpoints
| Nombre | Ancho | Comportamiento |
| :--- | :--- | :--- |
| **Mobile** | `320px – 767px` | App shell nativo (`100dvh`), header compacto (`56px`), scroll interno en `<main>`, barra de pestañas fija inferior (`68px` + safe-area), grids en 1 columna, modales como bottom sheet. |
| **Tablet** | `768px – 1023px` | Navegación superior compacta, grids 2 columnas, paneles metodológicos en 2×2 o acordeón vertical, modales centrados. |
| **Desktop** | `1024px – 1440px+` | Navbar flotante con morph al hacer scroll, bento 3 columnas, paneles metodológicos horizontales expandibles (4 columnas), split editoriales 12 columnas. |

### 5.3 Alternancia de Superficies (Sin Divisores)
1. **Hero**: Full-bleed Fotografía Luminosa (`#141714` fallback)
2. **Confianza y Estadísticas**: `#FFFFFF`
3. **Nuestros Programas (FR-03)**: `#F3F2EE`
4. **Metodología Pedagógica**: `#FFFFFF`
5. **Instalaciones y Seguridad**: `#F3F2EE`
6. **Testimonios de Padres**: `#FFFFFF` (Carrusel infinito continuo con tarjetas `#F3F2EE` y `#E8EFD0`)
7. **Preguntas Frecuentes (FAQ)**: `#F3F2EE`
8. **Admisiones / Contacto (FR-01)**: `#FFFFFF` (con contenedor de formulario `#F3F2EE`)
9. **Footer**: `#F3F2EE` (separado del blanco de Admisiones)

---

## 6. Visual Effects

### 6.1 Border Radius
| Token | Valor | Uso |
| :--- | :--- | :--- |
| `--radius-sm` | `8px` | Caja interior del icono de flecha en botones CTA |
| `--radius-md` | `12px` | Botones primarios, inputs de formulario, pills de filtro, contenedor de iconos |
| `--radius-lg` | `20px` | Navbar flotante desktop, paneles secundarios |
| `--radius-xl` | `24px` | Tarjetas bento, marcos fotográficos, paneles metodológicos, formulario, modales/bottom sheets |
| `--radius-full` | `9999px` | Botones circulares de carrusel/acordeón (`44×44px`), botón flotante WhatsApp, avatares |

### 6.2 Shadows & Elevation
Siguiendo la estética editorial plana de Olea Wellness, las tarjetas en flujo **no llevan sombra** (usan contraste de superficie). Las sombras se reservan exclusivamente para capas flotantes:
- `--shadow-nav-float`: `0 8px 30px rgba(28, 31, 26, 0.08)` (Navbar flotante al hacer scroll)
- `--shadow-tabbar`: `0 -4px 20px rgba(28, 31, 26, 0.06)` (Barra de pestañas inferior en móvil)
- `--shadow-floating`: `0 12px 32px rgba(20, 23, 20, 0.16)` (Widget WhatsApp y modales/bottom sheets)

---

## 7. Component Guidelines

### 7.1 Primary CTA Button (Olea Split-Arrow Pattern)
- **Altura mínima**: `48px` (`min-h-[48px]`) para ergonomía táctil.
- **Padding**: `5px 5px 5px 20px`.
- **Radio**: `12px`.
- **Variante Forest (sobre claro)**: Fondo `#2D3B2E`, texto `#FFFFFF`, caja de icono derecha `38×38px` en `#FFFFFF` (`rounded-[8px]`) con flecha `ArrowRight` en `#2D3B2E`.
- **Variante Light (sobre Hero / oscuro)**: Fondo `#FFFFFF`, texto `#1C1F1A`, caja de icono derecha `38×38px` en `#2D3B2E` (`rounded-[8px]`) con flecha `ArrowRight` en `#FFFFFF`.

### 7.2 Secondary / Tab Pill Buttons
- **Altura mínima**: `48px` en tabs interactivos de programas (`px-5`).
- **Radio**: `12px`.
- **Inactivo**: Fondo `#FFFFFF`, texto `#1C1F1A`, hover `#ECEBE6`.
- **Activo**: Fondo `#2D3B2E`, texto `#FFFFFF`.

### 7.3 Form Inputs & Checkbox (FR-01 / NFR-03)
- **Altura**: `48px` (`min-h-[48px]`).
- **Fondo**: `#FFFFFF`.
- **Borde**: `1px solid #E3E2DD` (excepción permitida para controles de formulario).
- **Radio**: `12px`.
- **Padding**: `0 16px`.
- **Focus**: `outline: 2px solid #2D3B2E; outline-offset: 2px; border-color: #2D3B2E`.
- **Error**: `border-color: #D9604F`, mensaje debajo en `13px` `#D9604F`.
- **Checkbox GDPR**: Hit area accesible `>= 44×44px`, acento `#2D3B2E`.

### 7.4 Framed Icon Containers
- **Familia única**: Lucide (`stroke-width="1.5"`).
- **Contenedor**: `w-11 h-11 rounded-xl bg-[#FFFFFF] border border-[#E3E2DD]` (o `bg-[#2D3B2E]/10` sobre blanco) con icono `w-5 h-5 text-[#2D3B2E]`.
- Iconos decorativos llevan `aria-hidden="true"`; botones de solo icono llevan `aria-label`.

### 7.5 Accordion (FAQ)
- Lista vertical limpia con `border-b border-[#E3E2DD]` entre ítems (excepción permitida para acordeón FAQ).
- Botón circular de `44×44px`: borde `1px solid #E3E2DD` con `+` en `#6B6E68` cuando está cerrado; fondo `#2D3B2E` con `−` en `#FFFFFF` cuando está abierto.

### 7.6 Modals & Mobile Bottom Sheets
- **Mobile (`< 768px`)**: Anclado al borde inferior (`bottom-0 inset-x-0`), `rounded-t-[24px]`, indicador táctil superior (`w-10 h-1 bg-[#E3E2DD] rounded-full`), `max-h-[85dvh] overflow-y-auto`, backdrop `rgba(20, 23, 20, 0.45)`.
- **Desktop (`>= 768px`)**: Diálogo centrado (`max-w-[520px]`), `rounded-[24px]`, padding `32px`, cierre con tecla `Escape`, click en backdrop y botón cerrar (`44×44px`).

---

## 8. Interaction States

| Estado | Comportamiento Estándar |
| :--- | :--- |
| **Hover** | CTA Forest → `#222E23` y flecha `translate-x-0.5`; CTA Light → `#F3F2EE`; Tab inactivo → `#ECEBE6`; Links → opacidad/cambio a `#2D3B2E`. |
| **Focus Visible** | `outline: 2px solid #2D3B2E; outline-offset: 2px;` sobre claro; `#CEE29B` sobre oscuro (`#26322A`). |
| **Active / Pressed** | `transform: scale(0.98)` sutil (`150ms ease-out`) en botones y tabs. |
| **Selected** | Tab activo `#2D3B2E` con texto `#FFFFFF`; Tab bar móvil activo `#2D3B2E` con pill `#E8EFD0`; Panel metodológico expandido ocupa mayor ancho en flex (`flex-[2.4]`). |
| **Disabled** | `opacity: 0.5; cursor: not-allowed; pointer-events: none`. |
| **Loading** | Spinner sutil inline en botón submit (`Enviando solicitud...`) + `aria-busy="true"`. |
| **Error** | Borde `#D9604F`, fondo de alerta `#F9E1DC`, texto `#9E3426` (`>= 4.5:1`), `role="alert"`. |
| **Success** | Banner `#E8EFD0` con icono `CheckCircle2` `#2D3B2E`, resumen de fecha reservada y opción para agendar otra visita. |

---

## 9. Reglas de Mantenimiento

1. Antes de añadir una nueva sección o vista, validar los tokens aquí documentados.
2. No introducir familias tipográficas fuera de `DM Sans` e `Inter`.
3. Mantener estrictamente la prohibición de tarjetas anidadas (`no cards inside cards`) y divisores estructurales innecesarios.
4. Cualquier nueva variante visual justificada debe registrarse primero en este archivo.

---

## 10. Motion System & Mapa de Movimiento

### 10.1 Separación Estricta de Motores (Cero Conflictos de Propiedades)
- **GSAP + ScrollTrigger (`src/scripts/gsap-scroll.ts`)**: Controla únicamente coreografía de apertura, paralaje scrub, revelado progresivo de texto, máscaras `clip-path`, contadores numéricos (`0 → valor`), barras de datos y revelado del wordmark del footer.
- **Lenis.js (`src/scripts/lenis-desktop.ts`)**: Smooth scroll activo **solo** en desktop con puntero fino (`(min-width: 768px) and (pointer: fine)` y sin `prefers-reduced-motion`), acoplado a `gsap.ticker` y `ScrollTrigger.update`.
- **Motion (`src/scripts/motion-ui.ts`)**: Controla únicamente microinteracciones, indicador físico deslizante de tabs, transiciones de paneles, carrusel táctil (swipe + botones), acordeón FAQ, bottom sheets / modales y respuesta táctil de botones.
- **Regla de Oro GPU-only**: Solo se animan `transform`, `opacity` y `clip-path`. Se respeta estrictamente `prefers-reduced-motion: reduce`.
- **App Shell Móvil (`< 768px`)**: Todos los `ScrollTrigger` usan `scroller: '#app-scroll'` vía `gsap.matchMedia()` para mantener la misma vida cinética dentro del scroll interno móvil.
- **Prevención de Triggers Desfasados**: Triggers creados en orden estricto de DOM (arriba → abajo) y `ScrollTrigger.refresh()` ejecutado tras `document.fonts.ready`, `load` y cada cambio de altura en acordeones/tabs/formulario.

### 10.2 Mapa de Movimiento por Sección (Sin Repetición Consecutiva)
1. **Hero (`#inicio`)**: Coreografía de apertura rápida sin bloquear LCP + paralaje `scrub` de profundidad en foto y bloque inferior-izquierdo.
2. **Confianza (`#confianza`)**: Revelado progresivo de texto palabra a palabra (`scrub`) + contadores animados (`1:6`, `4.9`, `98%`, `100%`) + crecimiento de barras semanales (`scaleY`).
3. **Programas (`#programas`)**: Revelado `clip-path` + zoom sutil en foto (GSAP) + indicador físico deslizante entre tabs y crossfade direccional (Motion).
4. **Metodología (`#enfoque`)**: Marquee continuo de pilares con máscara lateral y pausa al hover + despliegue lateral escalonado de los 4 paneles (GSAP) + transición física al expandir (Motion).
5. **Instalaciones (`#instalaciones`)**: Escenario sticky full-bleed de 4 pasos controlado por scroll (estructura `.framer-m7fi44` de Auria con tokens visuales de `DESIGN.md`): navegación lateral interactiva `01–04` (GSAP ScrollTrigger + Motion crossfade de fondo, escala y titular).
6. **Testimonios (`#testimonios`)**: Carrusel infinito continuo sobre lienzo blanco `#FFFFFF` con tarjetas `#F3F2EE` y `#E8EFD0`, máscara de desvanecimiento lateral y pausa al hover (GPU `translate3d`) + entrada de cabecera vía GSAP.
7. **FAQ (`#faq`)**: Indicador de progreso de lectura sincronizado con scroll en columna sticky (GSAP `scrub`) + acordeón físico con rotación suave y refresco automático de ScrollTrigger (Motion).
8. **Admisiones (`#admisiones`)**: Revelado `clip-path` + zoom sutil en la fotografía del aula junto a la elevación de la superficie del formulario (GSAP) + microestados de error/confirmación spring (Motion).
9. **Footer**: Entrada escalonada sutil de las 4 columnas editoriales (GSAP).


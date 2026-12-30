# DECISIONS.md — Registro de Decisiones Arquitectónicas y Resolución de Ambigüedades

Este documento detalla cada ambigüedad o conflicto encontrado en el prompt y en las reglas del proyecto, junto con el criterio técnico y de producto aplicado para resolverlo.

---

## 1. Misma URL para Arquitectura (Web A) y Sistema Visual (Web B)
- **Ambigüedad**: El prompt indica separar la arquitectura funcional (Web A) y el sistema visual (Web B) usando dos referencias distintas, pero ambas apuntan a `https://olea-wellness.framer.website/`.
- **Decisión**: Se extrajo de `olea-wellness.framer.website` tanto la **arquitectura estructural y patrones de interacción** (Hero full-bleed, Bento asimétrico de métricas, Tabs filtrables, Paneles horizontales expandibles, Split editorial con dirección, Carrusel de testimonios sobre fondo oscuro, Acordeón FAQ 2 columnas y Footer editorial con wordmark) como el **sistema de design tokens exactos** (paleta `#FFFFFF`, `#F3F2EE`, `#ECEBE6`, `#2D3B2E`, `#26322A`, `#CEE29B`, `#E8EFD0`, `#F2A33A`, radios `24px/12px`, botones split-arrow).
- **Criterio**: Mantener fidelidad absoluta a la referencia proporcionada, pero adaptando el orden de secciones y flujos a los requisitos específicos del negocio educativo preescolar (FR-01, FR-02, FR-03) y aplicando estrictamente las reglas anti-slop y globales del proyecto.

---

## 2. Conflicto Tipográfico: `Hanken Grotesk` (Referencia) vs. Whitelist Global
- **Conflicto**: `olea-wellness.framer.website` utiliza `Hanken Grotesk` (peso `300` para titulares display). Sin embargo, la regla global **Approved Typeface Whitelist** restringe estrictamente el proyecto a: `Inter`, `Geist`, `Plus Jakarta Sans`, `Sora`, `Google Sans`, `Playfair Display`, `Libre Baskerville` y `DM Sans`.
- **Decisión**: Se seleccionó **`DM Sans`** (pesos `300, 400, 500, 600`) para display y encabezados, emparejado con **`Inter`** (`400, 500, 600`) para cuerpo, formularios y cifras tabulares.
- **Criterio**: Las reglas globales tienen precedencia estricta. `DM Sans` en peso `300` con tracking negativo (`-0.025em`) replica con alta fidelidad la proporción geométrica-humanista, ligereza editorial y ritmo visual de `Hanken Grotesk` sin incumplir la whitelist.

---

## 3. Conflicto de Divisores: "Líneas hairline" (Anti-Slop) vs. "Zero Unnecessary Dividers" (Regla Global)
- **Conflicto**: Una pauta del prompt sugiere usar líneas hairline en lugar de cajas anidadas, mientras que la regla global **Visual Separation & Zero Unnecessary Dividers** prohíbe `border-t`, `border-b`, `border-y`, `divide-*` y `<hr>` para subrayar encabezados, separar secciones o dividir columnas/tarjetas, permitiendo únicamente bordes en controles de formulario y separadores internos de acordeón FAQ.
- **Decisión**: Se eliminaron todas las líneas horizontales bajo cabeceras de sección (`// ABOUT US`), entre secciones y entre métricas de testimonios. La separación visual se logra alternando superficies (`#FFFFFF` ↔ `#F3F2EE` ↔ `#26322A`) y aplicando espacio en blanco generoso (`py-24 lg:py-[120px]`). Se mantuvieron bordes `1px solid #E3E2DD` únicamente en inputs/selects de formulario, marcos de iconos y separadores internos del acordeón FAQ.
- **Criterio**: Cumplimiento estricto de la jerarquía de reglas globales manteniendo la limpieza anti-slop (cero tarjetas anidadas).

---

## 4. Hero Architecture: Olea Reference vs. Regla Explícita Anti-Slop Hero
- **Conflicto**: En Olea Wellness, el Hero incluye un indicador con punto arriba a la izquierda (`• ACCEPTING NEW MEMBERS`), el subtítulo + botón en la esquina inferior derecha y una fila de metadatos de ciudad abajo. El prompt impone explícitamente: **«Cero adornos sobre el H1»**, **«Restricción de arquitectura explícita para Hero: Full-bleed luminoso con CTA único abajo-izquierda»**, **«Máximo 3 elementos»** y **«Prohibido cubrir más del 35% de la foto con scrims oscuros»**.
- **Decisión**: Se implementó un Hero full-bleed con fotografía luminosa natural de aulas preescolares, **cero badges/pills/etiquetas** sobre el H1, y exactamente **3 elementos agrupados abajo-izquierda**: Titular H1 (`5 palabras`), 1 frase corta (`14 palabras`) y 1 CTA único (`Agendar tour escolar →`). Se utiliza un degradado direccional sutil limitado al tercio inferior izquierdo (`<= 32%` del área) para asegurar contraste WCAG AA (`> 7:1`) sin oscurecer rostros ni la escena luminosa.
- **Criterio**: Cumplir literalmente la restricción explícita de Hero del prompt y la densidad máxima de copy.

---

## 5. Identidad de Marca e Idioma
- **Ambigüedad**: El prompt solicita una Landing Page para un programa de aprendizaje preescolar en español, sin especificar nombre comercial, dirección física ni teléfono.
- **Decisión**: Se creó la marca ficticia realista **"Luma Kinder"** (con campus simulado en Ciudad de México, horario `Lunes a Viernes · 07:30 – 17:30`, teléfono de admisiones y correo `admisiones@lumakinder.edu.mx`), completamente en español neutro natural.
- **Criterio**: Un nombre corto y luminoso de 4 letras (`Luma`) armoniza con la identidad orgánica del sistema visual de Olea (incluido el wordmark gigante del footer) y transmite calidez educativa.

---

## 6. Móvil: App Shell Nativo vs. Landing One-Page Clásica
- **Ambigüedad**: Una landing one-page suele usar scroll de documento y menú hamburguesa, pero el prompt ordena explícitamente: *«En vista móvil, usa un app shell nativo: barra de pestañas inferior, header compacto, solo scroll interno y modales como bottom sheets»*.
- **Decisión**: En `< 768px`, el viewport se bloquea a `100dvh` (`overflow-hidden flex flex-col`) con:
  1. Header compacto superior (`56px`) con marca y botón directo `Tour`.
  2. Contenedor `<main>` dedicado como único scroller interno (`flex-1 overflow-y-auto overscroll-y-contain`).
  3. Barra de pestañas inferior fija (`68px` + `env(safe-area-inset-bottom)`) con 4 secciones clave (`Inicio`, `Programas`, `Enfoque`, `Visitas`) sincronizadas mediante `IntersectionObserver`.
  4. Todos los modales (Folleto descargable y Política de Privacidad) se comportan como **bottom sheets** deslizados desde abajo en móvil y diálogos centrados en desktop.
  5. El botón flotante de WhatsApp (FR-02) se eleva a `bottom-[84px]` en móvil para no colisionar jamás con la barra de pestañas inferior.
- **Criterio**: Entregar una ergonomía móvil genuinamente nativa sin sacrificar la fluidez desktop.

---

## 7. Arquitectura de Backend / CRM para FR-01 y Performance (NFR-01)
- **Ambigüedad**: FR-01 requiere almacenar leads en CRM/BD y enviar notificación al equipo administrativo, mientras que NFR-01 exige carga inicial `< 2.0s` y Lighthouse Performance `90+`.
- **Decisión**: Se utiliza **Astro 5** con renderizado estático por defecto para `/` (HTML pre-renderizado para FCP/LCP instantáneo y JavaScript mínimo sin frameworks pesados en cliente) combinado con `@astrojs/node` (standalone) y un endpoint real `POST /api/admissions` (`prerender = false`). El endpoint valida todos los campos obligatorios y el consentimiento GDPR (NFR-03), guarda cada solicitud en `data/admissions-leads.json` (simulando CRM persistente) y registra el payload de notificación administrativa en `data/admin-notifications.log`. Además, el cliente incluye validación progresiva e idempotente para feedback inmediato.
- **Criterio**: Máximo rendimiento en Core Web Vitals (cero React/Vue hydration overhead) unido a una implementación full-stack real y auditable del formulario de captación.

---

## 8. Cabeceras No Repetitivas y Prohibición de Tarjetas Anidadas
- **Ambigüedad**: Olea Wellness repite la cabecera `// LABEL [ 01 ]` + H2 en casi todas sus secciones y superpone tarjetas flotantes sobre fotografías en la sección 02.
- **Decisión**: Se eliminó el patrón repetitivo `// LABEL [ 0X ]` y se varió la composición de encabezado por sección (declaración editorial centrada/ancha en Confianza, cabecera con tabs en Programas, split izquierda/derecha en Metodología, narrativa lateral en Instalaciones, cabecera con rating en Testimonios, columna fija lateral en FAQ y encabezado directo en Admisiones). Ninguna tarjeta contiene otra tarjeta en su interior.
- **Criterio**: Cumplir estrictamente las reglas anti-slop («No repitas la misma cabecera en todas las secciones» y «Prohibido poner cards dentro de cards»).

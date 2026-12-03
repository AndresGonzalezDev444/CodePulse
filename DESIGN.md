---
name: CodePulse
description: Estudio de ingeniería de software dirigido por su fundador bajo estética arquitectónica monocroma con video en bucle y un único acento pastel sólido.
colors:
  canvas: "#FFFFFF"
  surface: "#F6F7F9"
  dark-stage: "#0D0F12"
  dark-canvas: "#0B0D10"
  dark-surface: "#13161C"
  dark-stage-deep: "#08090C"
  media-stage: "#16181D"
  ink: "#111317"
  ink-hover: "#2A2F38"
  ink-secondary: "#4E5460"
  ink-muted: "#5C6370"
  ink-inverse: "#FFFFFF"
  ink-inverse-muted: "#D2D7E0"
  dark-ink: "#F3F5F8"
  dark-ink-hover: "#DCE2EB"
  dark-ink-secondary: "#B4BCC9"
  dark-ink-muted: "#9AA3B2"
  border: "#E2E5EB"
  border-input: "#838B99"
  dark-border: "#252A34"
  dark-border-input: "#6D7686"
  dark-scrollbar: "#39404E"
  image-outline: "rgba(0, 0, 0, 0.1)"
  image-outline-subtle: "rgba(0, 0, 0, 0.08)"
  dark-image-outline: "rgba(255, 255, 255, 0.12)"
  scrollbar: "#C2C8D2"
  pastel: "#E4ECF4"
  pastel-hover: "#D7E3F0"
  pastel-ink: "#1B2D42"
  pastel-border: "#C4D3E3"
  dark-pastel: "#24364B"
  dark-pastel-hover: "#2E445E"
  dark-pastel-ink: "#DFECFA"
  dark-pastel-border: "#37516E"
  error: "#B42318"
  error-surface: "#FEF3F2"
  dark-error: "#F9857A"
  dark-error-surface: "#3A1816"
  success: "#165B33"
  success-surface: "#EAF5EE"
  dark-success: "#7EE2A8"
  dark-success-surface: "#132F1F"
typography:
  display:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(2.5rem, 5.2vw, 4.35rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.025em"
  headline:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "clamp(1.875rem, 3.2vw, 2.75rem)"
    fontWeight: 700
    lineHeight: 1.14
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Bricolage Grotesque, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.22
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Schibsted Grotesk, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "0em"
  label:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.8125rem"
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: "0em"
rounded:
  sm: "6px"
  md: "10px"
  pill: "9999px"
spacing:
  xs: "8px"
  sm: "12px"
  md: "16px"
  lg: "24px"
  xl: "32px"
  2xl: "48px"
  3xl: "96px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ink-inverse}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  button-primary-hover:
    backgroundColor: "{colors.ink-hover}"
  button-hero:
    backgroundColor: "{colors.ink-inverse}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  button-outline:
    backgroundColor: "{colors.canvas}"
    textColor: "{colors.ink}"
    rounded: "{rounded.sm}"
    padding: "12px 22px"
  pastel-tag:
    backgroundColor: "{colors.pastel}"
    textColor: "{colors.pastel-ink}"
    rounded: "{rounded.sm}"
    padding: "5px 12px"
---

# Design System: CodePulse

## Overview

**Creative North Star: "El Monográfico Arquitectónico de Ingeniería"**

CodePulse adopta una estética monocroma editorial y arquitectónica que reemplaza los degradados neón genéricos por planos limpios de papel blanco, carbón mate y un único pastel azul pizarra sólido derivado directamente del logotipo oficial. La experiencia abre con el estudio en movimiento a través del video en bucle continuo en un escenario oscuro contenido, y transiciona de inmediato hacia páginas blancas estructuradas por líneas divisorias de 1px y jerarquía tipográfica marcada.

El sistema privilegia la claridad funcional sobre el adorno: sin tarjetas anidadas, sin texto con degradado, sin brillos cromáticos y sin métricas inventadas. Cada superficie mantiene alto contraste WCAG AA y comunica directamente la capacidad técnica de Robinson Andres Gonzalez Quintero como CEO y desarrollador Full Stack.

**Key Characteristics:**
- Cero degradados CSS (`linear-gradient` o `radial-gradient`) en toda la interfaz.
- Contraste neto entre escenario cinematográfico oscuro del hero (`#0D0F12`) y cuerpo editorial blanco/alabastro (`#FFFFFF` / `#F6F7F9`).
- Un único acento pastel sólido (`#E4ECF4`) reservado para etiquetas de rol, categoría y estados de confirmación.
- Tipografía autohospedada en WOFF2 (`latin` y `latin-ext`) para renderizado consistente sin saltos visuales.

## Colors

La paleta parte de blanco puro y carbón profundo, extendida con un único pastel sólido azul pizarra armonizado con `images/Logo-CodePulse.png`.

### Primary
- **Tinta Carbón** (`#111317`): Color principal para tipografía, botones primarios sobre fondo claro, estados activos e iconos monocromos.
- **Pizarra Pastel Sólido** (`#E4ECF4`): Único acento pastel del sistema; utilizado en etiquetas de rol/categoría (`pastel-tag`), estado hover del botón principal sobre el video y panel de confirmación del formulario.
- **Tinta Pizarra Profunda** (`#1B2D42`): Color de texto obligatorio sobre superficies pastel (`#E4ECF4`) y selección de texto (`::selection`) para asegurar contraste superior a 11:1.

### Neutral
- **Blanco Galería** (`#FFFFFF`): Fondo base de navegación, hero invertido, perfil de fundador, tarjetas de proyecto y pie de página.
- **Alabastro Técnico** (`#F6F7F9`): Superficie alterna para bloques de proyectos realizados y contacto.
- **Carbón Cinematográfico** (`#0D0F12`): Base del escenario hero detrás del video en bucle continuo.
- **Gris Grafito** (`#4E5460`): Párrafos descriptivos y enlaces secundarios sobre blanco.
- **Gris Técnico** (`#5C6370`): Metadatos en monoespaciado, conteo de capturas y texto legal.
- **Línea Estructural** (`#E2E5EB`): Divisores de 1px entre filas de servicios, tarjetas y secciones.
- **Borde de Campo** (`#838B99`): Borde visible en reposo para inputs y selects (contraste no textual superior a 3:1).

### Named Rules
**The Zero-Gradient Rule.** Ningún elemento de texto, fondo, botón o borde utiliza gradientes ni sombras luminosas de color. El énfasis proviene del contraste sólido entre blanco, negro y un pastel único.
**The Pastel-Ink Rule.** Todo texto dentro de una etiqueta o superficie pastel (`#E4ECF4`) debe usar tinta pizarra profunda (`#1B2D42`), nunca gris neutro.

## Typography

**Display Font:** `Bricolage Grotesque` (weights 500–800, variable autohospedada)
**Body Font:** `Schibsted Grotesk` (weights 400–700, variable autohospedada)
**Label/Mono Font:** `JetBrains Mono` (weights 400–500, variable autohospedada)

**Character:** La combinación opone la presencia editorial geométrica de `Bricolage Grotesque` en titulares contra la precisión suiza legible de `Schibsted Grotesk` en prosa de cuerpo, reservando `JetBrains Mono` exclusivamente para etiquetas de stack técnico y contadores tabulares.

### Hierarchy
- **Display** (700, `clamp(2.5rem, 5.2vw, 4.35rem)`, `1.06` line-height, `-0.025em`): Exclusivo para el `h1` del hero.
- **Headline** (700, `clamp(1.875rem, 3.2vw, 2.75rem)`, `1.14` line-height, `-0.02em`): Encabezados `h2` de sección con `text-wrap: balance`.
- **Title** (600–700, `1.25rem`–`1.5rem`, `1.22`–`1.25` line-height): Títulos de proyectos (`h3`) y filas de capacidades.
- **Body** (400, `1rem`–`1.0625rem`, `1.6` line-height): Copys descriptivos acotados a `56ch`–`60ch` con `text-wrap: pretty`.
- **Label / Mono** (500, `0.78125rem`–`0.84375rem`, `1.3` line-height): Etiquetas de stack, chips tecnológicos y contadores (`font-variant-numeric: tabular-nums`).

### Named Rules
**The Direct-Heading Rule.** Los encabezados `h1` y `h2` hablan por sí solos sin etiquetas `eyebrow` o numeración decorativa encima, manteniendo mayor margen superior que inferior.

## Layout

Contenedor centrado con ancho máximo de `1200px` (`--container-max: 1200px`) y relleno lateral fluido `clamp(20px, 4vw, 48px)`. Espaciado vertical amplio entre secciones (`96px` en escritorio, `64px` por debajo de `820px`) y `scroll-padding-block-start: 96px` para despejar el encabezado fijo de `72px`.

- **Hero:** Altura mínima `calc(100dvh - 72px)` con video de fondo continuo (`videos/video_fondo.mp4`), velo mate uniforme y barra inferior de capacidades + control accesible de pausa.
- **Servicios:** Composición asimétrica `5fr / 7fr` con columna izquierda fija (`position: sticky`) y libro técnico de filas separadas por líneas de `1px`.
- **Proyectos:** Grilla asimétrica de `2` columnas (`1` columna bajo `960px`) donde el proyecto principal (`BugaReport`) ocupa el ancho completo en composición horizontal destacada junto a `Don Karlos - Software` y `Consultex` abajo.
- **Fundador:** Retrato `3:4` (`images/foto-robinson.jpeg`) a la izquierda y biografía, enlaces externos (`target="_blank"`) y matriz de 11 tecnologías a la derecha.
- **Tema Oscuro & Animación Bidireccional:** Selector en barra superior que conmuta el documento entre claro (`#FFFFFF`) y carbón oscuro (`#0B0D10`) preservando el logo sobre una base blanca limpia, junto con revelados direccionales suaves al desplazarse hacia abajo y hacia arriba.

## Elevation & Depth

Sistema plano por defecto basado en contraste tonal de superficies (`#FFFFFF` vs `#F6F7F9`) y bordes estructurales de `1px solid #E2E5EB`.

### Shadow Vocabulary
- **Dialog Elevation** (`box-shadow: 0 24px 64px rgba(17, 19, 23, 0.22)`): Reservada únicamente para el modal nativo `<dialog>` abierto sobre fondo con `backdrop-filter: blur(4px)`.

### Named Rules
**The Flat-By-Default Rule.** Las tarjetas de proyectos, paneles de contacto y listas de capacidades no llevan sombra en reposo ni en hover; la interacción se expresa mediante cambio de borde a `#111317` y desplazamiento sutil de `2px`.

## Shapes

Geometría precisa y contenida: `6px` (`--radius-sm`) para botones, etiquetas pastel, chips técnicos, inputs y controles de cierre; `10px` (`--radius-md`) para tarjetas de proyecto, panel de contacto, retrato del fundador y ventana de diálogo. Ningún contenedor o botón principal usa bordes en píldora completa (`9999px`).

## Components

### Buttons
- **Shape:** Esquinas precisas (`6px` de radio), altura mínima `46px`, transición en `160ms cubic-bezier(0.23, 1, 0.32, 1)`, compresión física `scale(0.97)` en `:active`.
- **Primary Dark:** Fondo `#111317`, texto `#FFFFFF`, relleno `12px 22px`, cambia a `#2A2F38` en hover de puntero fino.
- **Hero Light:** Fondo `#FFFFFF`, texto `#111317`, cambia al acento pastel `#E4ECF4` con texto `#1B2D42` en hover.
- **Outline Dark:** Fondo `#FFFFFF`, borde `1px solid #838B99`, texto `#111317`, oscurece borde a `#111317` y fondo a `#F6F7F9` en hover.

### Chips
- **Pastel Tag:** Fondo sólido `#E4ECF4`, texto `#1B2D42`, tipografía `JetBrains Mono` `0.78125rem`, relleno `5px 12px`, radio `6px`.
- **Tech Chip:** Fondo `#F6F7F9`, borde `1px solid #E2E5EB`, texto `#4E5460`, radio `6px`, relleno `4px 10px`.

### Cards / Containers
- **Corner Style:** `10px` (`--radius-md`).
- **Background:** `#FFFFFF` sobre fondo `#F6F7F9` (proyectos y panel de contacto).
- **Shadow Strategy:** Sin sombra en reposo.
- **Border:** `1px solid #E2E5EB` (`#111317` al hacer hover en tarjetas interactivas).
- **Internal Padding:** `28px` en cuerpo de proyecto; `clamp(24px, 4vw, 36px)` en contacto.

### Inputs / Fields
- **Style:** Fondo `#FFFFFF`, borde `1px solid #838B99` (`>= 3:1`), radio `6px`, tamaño mínimo `16px` (`1rem`) para evitar zoom en iOS, relleno `12px 14px`.
- **Focus:** Anillo visible `2px solid #111317` con `outline-offset: 2px` y borde `#111317`.
- **Error:** Borde `#B42318` con `aria-invalid="true"` y mensaje en línea debajo del campo.

### Navigation
- **Style:** Barra pegajosa blanca (`72px` de alto) con borde inferior `1px solid #E2E5EB`, logotipo oficial `images/Logo-CodePulse.png` a la izquierda, 3 enlaces de sección + botón CTA a la derecha, y cajón móvil accesible a pantalla completa bajo `820px`.

### Case-Study Dialog
- Modal nativo `<dialog>` con `showModal()`, `overscroll-behavior: contain`, visor 16:9 con flechas anterior/siguiente, tira de miniaturas seleccionables y navegación por teclado (`Escape`, `ArrowLeft`, `ArrowRight`).

## Do's and Don'ts

### Do:
- **Do** mantener los colores estrictamente en blanco (`#FFFFFF`), carbón (`#111317`), alabastro (`#F6F7F9`) y el pastel sólido único (`#E4ECF4` con tinta `#1B2D42`).
- **Do** abrir todos los enlaces externos (`andresgonzalezdev.me`, LinkedIn y GitHub) en una pestaña nueva con `target="_blank" rel="noopener noreferrer"`.
- **Do** usar el logotipo oficial `images/Logo-CodePulse.png` únicamente sobre fondos claros para preservar la legibilidad de sus trazos oscuros.

### Don'ts:
- **Don't** añadir gradientes lineales o radiales, sombras de brillo neón o texto con degradado.
- **Don't** introducir tarjetas anidadas, etiquetas `eyebrow` sobre los títulos o tipografías genéricas (`Inter`, `Poppins`, `Roboto`).
- **Don't** ocultar secciones bajo `opacity: 0` dependiente de scroll ni eliminar la reproducción automática en bucle de `videos/video_fondo.mp4`.

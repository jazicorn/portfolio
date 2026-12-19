# Design System & Visual Tokens

> **Status:** Production design tokens and self-hosted fonts implemented in [`src/styles/tokens.css`](../src/styles/tokens.css) and [`src/styles/fonts.css`](../src/styles/fonts.css), derived from the approved Figma Style System (`jazicorn.dev` — `01 — Style / 01 Mascot Sheet, Color & Type`).

This document is the project-specific visual source of truth for **`jazicorn.dev`**, complementing the universal accessibility and anti-pattern rules in [`.codex/design/`](../.codex/design/DESIGN_GUIDELINES.md).

---

## 1. Visual Character & Geometry

- **Monochrome-first ground (90%+ of layout):** High-contrast white canvas (`#FFFFFF`) and obsidian dark bands (`#09090B`) carry primary structure and hierarchy.
- **Whisper route washes:** Each top-level route uses at most one pale pastel wash for quiet compositional grounding—never stacked together or used as saturated blocks.
- **Sharp 0px architecture:** `--radius-none: 0px` across containers, cards, buttons, and image plates. Hairline rules (`1px`) and spacing establish structure instead of rounded card shadows.
- **Responsive frame geometry:** `1440px` desktop reference (`64px` inline gutters, `1312px` max content width via `--container-max: 82rem`), scaling smoothly down to `390px` mobile (`24px` inline gutters via `--gutter-inline`).

---

## 2. Color System

### Light Monochrome Foundation

| Token                    | Value                    | Role                                          |
| ------------------------ | ------------------------ | --------------------------------------------- |
| `--color-canvas`         | `#FFFFFF`                | Primary light page ground (`--color-surface`) |
| `--color-surface-subtle` | `#F5F4F2`                | Studio Gray secondary surface                 |
| `--color-surface-panel`  | `#FAFAFB`                | Quiet Shoji / architectural background pane   |
| `--color-surface-plate`  | `#F2F2F3`                | Neutral showcase plate                        |
| `--color-ink`            | `#131315`                | Primary body & heading ink                    |
| `--color-ink-strong`     | `#09090B`                | High-contrast obsidian display ink            |
| `--color-ink-secondary`  | `#52525B`                | Supporting prose & secondary copy             |
| `--color-ink-muted`      | `#636068`                | Metadata, captions, and muted labels          |
| `--color-border`         | `rgba(19, 19, 21, 0.12)` | Standard light hairline rule                  |
| `--color-border-strong`  | `rgba(19, 19, 21, 0.22)` | Emphasized control & section borders          |
| `--color-border-subtle`  | `#E4E4E7`                | Solid neutral hairline                        |

### Dark Surfaces (Manifesto, Footer, Navigation Overlay, Dark Plates)

| Token                           | Value                       | Role                                               |
| ------------------------------- | --------------------------- | -------------------------------------------------- |
| `--color-dark-surface`          | `#09090B`                   | Primary dark section & overlay ground              |
| `--color-dark-surface-elevated` | `#111113`                   | Elevated dark preview plate                        |
| `--color-dark-surface-panel`    | `#161619`                   | Nested dark telemetry panel                        |
| `--color-dark-checker`          | `#18181E`                   | Subtle decorative dark checker cell                |
| `--color-dark-ink`              | `#FFFFFF`                   | Primary text on dark grounds                       |
| `--color-dark-ink-secondary`    | `#E4E4E7`                   | Body and directory links on dark grounds           |
| `--color-dark-ink-muted`        | `#A1A1AA`                   | Muted labels & small mono headings on dark grounds |
| `--color-dark-border`           | `rgba(255, 255, 255, 0.12)` | Dark hairline rule                                 |
| `--color-dark-border-strong`    | `#27272A`                   | Emphasized dark control border                     |

### Route Whisper Washes (1 per route)

| Route             | Token                 | Value     | Supporting Rule Token                  |
| ----------------- | --------------------- | --------- | -------------------------------------- |
| Home              | `--color-wash-sakura` | `#FBF2F9` | `--color-wash-sakura-rule` (`#EAE0E8`) |
| Work / Case Study | `--color-wash-sky`    | `#EEF5FB` | `--color-wash-sky-rule` (`#D6E3EE`)    |
| About / Info      | `--color-wash-butter` | `#FCF6E6` | `--color-wash-butter-rule` (`#EAE0C5`) |
| Contact           | `--color-wash-lilac`  | `#F2EDFA` | `--color-border`                       |

### Micro-Signal Dots & Decorative Swatches

- **Micro-Signal Dots (6–8px status & active navigation indicators only, always paired with text):**
  - `--color-signal-light`: `#A8297A` (light grounds)
  - `--color-signal-dark`: `#F5B5E2` (dark grounds)
- **Mascot Swatch Accents (decorative micro-swatch bar only; never for text or sole state cues):**
  - `--color-swatch-sakura` (`#F5CBE9`), `--color-swatch-butter` (`#F5E1A4`), `--color-swatch-sky` (`#BBD8F2`), `--color-swatch-lilac` (`#D4C5EE`).

---

## 3. WCAG 2.2 AA Contrast Verification

All semantic text and signal pairings were computed using the WCAG 2.x relative-luminance formula per [`.codex/design/ACCESSIBILITY_CONTRAST.md`](../.codex/design/ACCESSIBILITY_CONTRAST.md):

| Pairing                              | Foreground | Background | Ratio     | Status  |
| ------------------------------------ | ---------- | ---------- | --------- | ------- |
| Primary ink on Canvas                | `#131315`  | `#FFFFFF`  | `18.56:1` | Pass AA |
| Strong ink on Canvas                 | `#09090B`  | `#FFFFFF`  | `19.90:1` | Pass AA |
| Secondary ink on Canvas              | `#52525B`  | `#FFFFFF`  | `7.73:1`  | Pass AA |
| Muted ink on Canvas                  | `#636068`  | `#FFFFFF`  | `6.17:1`  | Pass AA |
| Muted ink on Studio Gray             | `#636068`  | `#F5F4F2`  | `5.61:1`  | Pass AA |
| Muted ink on Sakura Wash             | `#636068`  | `#FBF2F9`  | `5.63:1`  | Pass AA |
| Muted ink on Butter Wash             | `#636068`  | `#FCF6E6`  | `5.72:1`  | Pass AA |
| Muted ink on Powder Sky Wash         | `#636068`  | `#EEF5FB`  | `5.61:1`  | Pass AA |
| Muted ink on Lilac Mist Wash         | `#636068`  | `#F2EDFA`  | `5.37:1`  | Pass AA |
| Sakura Signal (Light) on Canvas      | `#A8297A`  | `#FFFFFF`  | `6.44:1`  | Pass AA |
| Sakura Signal (Light) on Sakura Wash | `#A8297A`  | `#FBF2F9`  | `5.87:1`  | Pass AA |
| White ink on Obsidian                | `#FFFFFF`  | `#09090B`  | `19.90:1` | Pass AA |
| Secondary light ink on Obsidian      | `#E4E4E7`  | `#09090B`  | `15.68:1` | Pass AA |
| Muted dark ink on Obsidian           | `#A1A1AA`  | `#09090B`  | `7.76:1`  | Pass AA |
| Sakura Signal (Dark) on Obsidian     | `#F5B5E2`  | `#09090B`  | `11.93:1` | Pass AA |

> **Intentional accessibility adjustment from Figma:** Some 10px mono footer/HUD labels in the Figma frames used `#FFFFFF66` on `#09090B` (`3.76:1`, failing 4.5:1 normal-text AA). Production code uses `--color-dark-ink-muted: #A1A1AA` (`7.76:1`) so all small uppercase monospace labels pass WCAG 2.2 AA.

---

## 4. Typography System

Self-hosted via `@fontsource` in [`src/styles/fonts.css`](../src/styles/fonts.css) with `font-display: swap`:

| Role                       | Package & Weights                                    | Token          | Usage Rules                                                                                                                                                                                            |
| -------------------------- | ---------------------------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **Display & UI Sans**      | `@fontsource-variable/dm-sans` (`opsz.css`, 400–700) | `--font-sans`  | Primary headlines, UI chrome, and body copy with `font-optical-sizing: auto`. Tight display tracking (`-0.035em`).                                                                                     |
| **Editorial Serif Accent** | `@fontsource/instrument-serif` (`400-italic.css`)    | `--font-serif` | Scaled at `--serif-accent-scale` (`1.15×`), tracking `-0.005em`. Use sparingly: max 1 accented word per authored statement (2–3 beats/page). Do not use on section H2s, card titles, or project names. |
| **Telemetry & Index Mono** | `@fontsource/ibm-plex-mono` (`400`, `500`, `600`)    | `--font-mono`  | Coordinates, route indices (`A—1`), metadata tags, HUD telemetry, and `[                                                                                                                               |     | PAUSE ]` controls (`--tracking-mono: 0.08em`). |

---

## 5. Hero 3D Mascot (`.glb`) Contract

The Home Hero renders the clean static Option B standing mascot ([`mascot-standing-hero.webp`](../public/images/mascot-standing-hero.webp)) until a sculpted, rigged 3D `.glb` asset is connected in [`src/config/site.ts`](../src/config/site.ts):

- **Target file path:** `public/models/jazicorn-mascot.glb` (enable by setting `HERO_MASCOT_MODEL.url` to `'/models/jazicorn-mascot.glb'`).
- **Expected skeletal animation clips:** Case-insensitive matching automatically resolves `Rest` (`Idle`/`Standing`), `Listening` (`Headphones`/`Music`), `Dancing` (`Dance`/`Groove`), and `Mirror` (`LookingInMirror`) and loops `Rest → Listening → Rest → Dancing → Rest → Mirror` via Three.js `AnimationMixer.crossFadeTo`.
- **Framing & orientation:** Export front-facing (`+Z`) with feet grounded on `Y = 0`; the stage auto-centers and scales the bounding box (`THREE.Box3`) without vertical bobbing or background shapes.
- **Performance target:** Prefer uncompressed or Meshopt-compressed `.glb` with WebP textures under ~2–3 MB; `prefers-reduced-motion` and WebGL failures fall back automatically to the static Option B render.

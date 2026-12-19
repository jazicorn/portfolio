<div align="center">

<a href="https://jazicorn.dev">
  <img src="./public/images/og-cover.jpg" alt="jazicorn.dev — Jasmine Anderson portfolio preview" width="840" />
</a>

<br />
<br />

# `J—A.` · jazicorn.dev

**Personal developer portfolio of Jasmine Anderson (Jazicorn)** — resilient web systems, WCAG 2.2 AA monochrome design tokens, editorial motion, and edge-first static delivery.

<p>
  <a href="#overview">Overview</a> ·
  <a href="#routes--surfaces">Routes</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#environment--cloudflare-setup">Environment</a> ·
  <a href="#documentation">Docs</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-09090B?style=for-the-badge&logo=react&logoColor=FFFFFF" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7_Strict-09090B?style=for-the-badge&logo=typescript&logoColor=FFFFFF" alt="TypeScript 7 Strict" />
  <img src="https://img.shields.io/badge/Vite+-1.11-09090B?style=for-the-badge&logo=vite&logoColor=FFFFFF" alt="Vite+ 1.11" />
  <img src="https://img.shields.io/badge/TanStack_Start-1.170-09090B?style=for-the-badge&logoColor=FFFFFF" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Cloudflare_Workers-Edge-09090B?style=for-the-badge&logo=cloudflareworkers&logoColor=FFFFFF" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/Three.js_+_R3F-WebGL_2-09090B?style=for-the-badge&logo=threedotjs&logoColor=FFFFFF" alt="Three.js and React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP_+_Lenis-Motion-09090B?style=for-the-badge&logo=greensock&logoColor=FFFFFF" alt="GSAP and Lenis" />
  <img src="https://img.shields.io/badge/pnpm-12-09090B?style=for-the-badge&logo=pnpm&logoColor=FFFFFF" alt="pnpm 12" />
</p>

</div>

---

## Overview

> **Project Status:** Feature-complete engineering build using temporary Figma visual-preview data. All routes (`Home`, `Work Index + Archive Slider`, `Case Study`, `Info`, `Contact + Sent Confirmation`, and `404`), global chrome, WCAG 2.2 AA design tokens, WebP media + OG/favicon metadata, GSAP + Lenis motion, lazy WebGL Hero stage, and Contact backend (Turnstile + Cloudflare Email Service) are implemented; final personal content authoring and live Cloudflare secret/email onboarding remain before launch.

### Engineering Highlights

- **Edge Prerendering:** Configured in [`vite.config.ts`](./vite.config.ts) with `tanstackStart({ prerender: { enabled: true, crawlLinks: true, failOnError: true } })`, `sitemap.xml` generation, and `@cloudflare/vite-plugin` targeting [`cloudflare.config.ts`](./cloudflare.config.ts).
- **Strict Static Analysis:** [`tsconfig.json`](./tsconfig.json) enables `strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax`, paired with type-aware Oxlint rules and `vite-plus/prefer-vite-plus-imports`.
- **Lazy Motion & WebGL Boundaries:** GSAP + Lenis `ScrollTrigger` sync and the R3F/GLSL Hero stage load only on the client when `prefers-reduced-motion` is inactive, with `[ || PAUSE ]` controls, offscreen/hidden-tab pausing, and complete static SSR fallbacks.
- **Lean Media & SEO:** Mascot and brand artwork under `public/images/` is resized and encoded in WebP (`96.9%` smaller than uncompressed originals), paired with `public/favicon.svg`, `public/images/og-cover.jpg`, Open Graph / Twitter Card helpers in [`src/lib/seo.ts`](./src/lib/seo.ts), and edge cache rules in [`public/_headers`](./public/_headers).
- **Fail-Closed Contact Backend:** [`src/server/contactSubmit.ts`](./src/server/contactSubmit.ts) validates inputs and field bounds server-side, enforces canonical Cloudflare Turnstile `siteverify` (action + hostname allowlist), and dispatches transactional email via Cloudflare's `EMAIL` (`send-email`) binding.

---

## Routes & Surfaces

| Route         | Surface        | Whisper Wash             | Key Interactive & Visual Features                                                                                                                                           |
| :------------ | :------------- | :----------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`           | **Home**       | Sakura (`#FBF0F4`)       | Blueprint rail hero, lazy WebGL GLSL mascot stage (`[ \|\| PAUSE ]`), manifesto, 4 Selected Works, About teaser, expandable Archive ledger, closing CTA                     |
| `/work`       | **Work Index** | Powder Sky (`#EEF5FB`)   | Topic filter rail, `[ ⊞ GRID ]`, `[ ≡ INDEX ]`, and full-screen dark `[ ◫ SLIDER ]` dialog with keyboard arrows & drag/scrub                                                |
| `/work/$slug` | **Case Study** | Powder Sky (`#EEF5FB`)   | Breadcrumb rail, metadata ledger, Gallery Mat Cutout hero, 2-column narrative, Precision Viewfinder HUD architecture, secondary plates, outcomes ledger, next-case hand-off |
| `/about`      | **Info**       | Butter Cream (`#FCF6E6`) | Oversized `JZ` watermark, bio & quick facts, obsidian Principles band, Experience ledger, 3-column Capabilities & Stack, closing CTA                                        |
| `/contact`    | **Contact**    | Lilac Mist (`#F2EDFA`)   | Asymmetric Split Horizon form, inquiry type selector, active-focus Lilac wash, `⌘↵` submit, Turnstile widget, Gallery Mat `Sent Confirmation` state                         |
| `*`           | **404**        | Monochrome Mat           | Gallery Mat Cutout recovery state with links back to Home and Work Index                                                                                                    |

---

## Architecture

```mermaid
flowchart LR
  Build["Vite+ & TanStack Start Build"] --> Static["Prerendered HTML + WebP Assets + Sitemap"]
  Static --> Edge["Cloudflare Workers Edge Assets"]
  Edge --> Browser["Browser Hydration"]
  Browser --> Motion["Lazy Client GSAP + Lenis (Reduced-Motion Safe)"]
  Browser --> WebGL["Lazy R3F + GLSL Hero Stage (WebGLStageBoundary)"]
  Browser --> Form["/contact Inquiry Form + Turnstile Widget"]
  Form --> ServerFn["submitContactInquiry Server Function"]
  ServerFn --> Siteverify["Cloudflare Turnstile Siteverify"]
  Siteverify --> EmailBinding["Cloudflare Workers EMAIL (send-email) Binding"]
```

---

## Tech Stack

Full rationale and SSR/prerender boundary rules live in [`docs/TECH_STACK.md`](./docs/TECH_STACK.md).

| Layer              | Choice                                                                             | Role                                                                                                                                        |
| :----------------- | :--------------------------------------------------------------------------------- | :------------------------------------------------------------------------------------------------------------------------------------------ |
| **UI**             | React 19                                                                           | Component architecture for a multi-page interactive portfolio.                                                                              |
| **Routing & SSR**  | TanStack Start + TanStack Router                                                   | Strongly typed file-based routing with build-time static prerendering and Cloudflare Workers SSR / server functions.                        |
| **Toolchain**      | Vite+ (`vp` CLI) + `pnpm` 12                                                       | Unified Rolldown bundler, Oxlint, Oxfmt, and Vitest workflow without separate ESLint/Prettier config sprawl.                                |
| **Language**       | TypeScript 7 (strict)                                                              | Strict type-checking across routes, content catalogs, server functions, and motion state.                                                   |
| **Runtime & Edge** | Cloudflare Workers (`@cloudflare/vite-plugin` v2, `cloudflare.config.ts`)          | Serves prerendered static assets from the edge while supporting Workers server functions and `send-email` bindings via `cf`.                |
| **Styling**        | Modern Vanilla CSS + CSS Modules + CSS custom properties                           | Zero-runtime external stylesheets organized with `@layer reset, tokens, base` and reduced-motion token overrides.                           |
| **Motion & 3D**    | `gsap`, `@gsap/react`, `lenis`, `three`, `@react-three/fiber`, `@react-three/drei` | Lazy client-only GSAP + Lenis `ScrollTrigger` editorial choreography and R3F/GLSL Hero stage with static reduced-motion fallbacks.          |
| **Bot & Mail**     | Cloudflare Turnstile + Cloudflare Email Sending                                    | Explicit widget + canonical server-side `siteverify` gating transactional mail sent via the Workers `EMAIL` binding.                        |
| **Testing**        | Vite+ Vitest (`vp test`)                                                           | Focused unit testing for pure content validation, metadata/SEO, state transitions, motion math, Turnstile verification, and email building. |

<details>
<summary><strong>Project Structure</strong> (expand directory tree)</summary>

```text
.
├── .env.example           # Safe template for Turnstile & Contact email configuration
├── cloudflare.config.ts   # Typed Cloudflare Worker configuration & EMAIL binding
├── docs/
│   ├── DESIGN_SYSTEM.md   # Production design tokens, typography, and WCAG AA audit
│   └── TECH_STACK.md      # Technical stack decisions and architecture notes
├── package.json           # Scripts, engine requirements, and dependencies
├── pnpm-workspace.yaml    # Vite+ / Vitest override pins and build settings
├── public/                # Static edge headers, favicon.svg, robots.txt, SVG accents, and WebP artwork
├── src/
│   ├── components/        # Global chrome, 404, motion boundaries, and route sections (home, work, case-study, info, contact)
│   ├── config/            # Site-wide metadata, asset paths, and named route constants
│   ├── content/           # Typed project/profile catalogs, validation, and unit tests
│   ├── lib/               # Pure UI state, formatting, SEO, dialog hooks, and unit tests
│   ├── motion/            # GSAP/Lenis choreography, WebGL stage math, capabilities, and tests
│   ├── routes/            # TanStack file-based routes
│   ├── server/            # Contact server function, Turnstile siteverify, Cloudflare Email builder, and tests
│   ├── styles/            # Layered reset, self-hosted fonts, tokens, and global CSS
│   ├── env.d.ts           # Typed Vite public environment declarations
│   ├── router.tsx         # TanStack Router factory configuration
│   └── routeTree.gen.ts   # Generated route tree (updated via routes:generate)
├── tsconfig.json          # Strict TypeScript compiler configuration
└── vite.config.ts         # Vite+, TanStack Start, Cloudflare, lint, fmt, and test config
```

</details>

---

## Getting Started

### Prerequisites

- **Node.js** `>= 24.0.0`
- **pnpm** `12.x` (`packageManager: pnpm@12.5.1`)
- **Cloudflare CLI (`cf`)** if deploying to Cloudflare Workers (Miniflare / `workerd` requires macOS 13.5+ or Linux with glibc 2.35+)

### Local Development

```bash
pnpm install
pnpm run dev
```

### Available Scripts

| Command                    | Description                                                                           |
| :------------------------- | :------------------------------------------------------------------------------------ |
| `pnpm run dev`             | Start the local Vite+ Node.js development server (`vp dev`).                          |
| `pnpm run dev:cf`          | Start the local dev server inside the Cloudflare Workers runtime (`CF_DEV=1 vp dev`). |
| `pnpm run build`           | Build and prerender the Cloudflare Workers bundle (`vp build`).                       |
| `pnpm run check`           | Run formatting, type-aware linting, and type checks (`vp check`).                     |
| `pnpm run lint`            | Run Oxlint with type-aware checks (`vp lint`).                                        |
| `pnpm run format`          | Format repository files with Oxfmt (`vp fmt`).                                        |
| `pnpm run format:check`    | Check formatting without modifying files (`vp fmt --check`).                          |
| `pnpm run test`            | Run Vitest unit tests (`vp test`).                                                    |
| `pnpm run routes:generate` | Regenerate `src/routeTree.gen.ts` (`tsr generate`).                                   |
| `pnpm run deploy`          | Deploy the Worker via Cloudflare CLI (`cf deploy`).                                   |

---

## Environment & Cloudflare Setup

Local development via `pnpm run dev` works out of the box without credentials (the `/contact` form runs in `LOCAL PREVIEW MODE` when Turnstile and the `EMAIL` binding are unset in dev, while production builds strictly fail closed).

<details>
<summary><strong>Environment Variables & Production Checklist</strong> (see <code>.env.example</code>)</summary>

| Variable                  | Scope            | Purpose                                                                                                                          |
| :------------------------ | :--------------- | :------------------------------------------------------------------------------------------------------------------------------- |
| `VITE_TURNSTILE_SITE_KEY` | Public (browser) | Cloudflare Turnstile widget site key rendered on `/contact`.                                                                     |
| `TURNSTILE_SECRET`        | Server secret    | Secret verified against `challenges.cloudflare.com/turnstile/v0/siteverify` (store via Cloudflare Worker secrets; never commit). |
| `TURNSTILE_HOSTNAMES`     | Server env       | Comma-separated allowed hostnames (e.g., `jazicorn.dev` in production — never include `localhost` in production).                |
| `CONTACT_FROM_EMAIL`      | Server env       | Sender address on a domain onboarded to Cloudflare Email Sending (default `noreply@jazicorn.dev`).                               |
| `CONTACT_TO_EMAIL`        | Server env       | Verified destination inbox for contact inquiries (default `hello@jazicorn.dev`).                                                 |

**Before production deploy:**

1. Replace temporary Figma visual-preview content in `src/content/projects.featured.data.ts`, `src/content/projects.archive.data.ts`, `src/content/profile.data.ts`, and `SOCIAL_LINKS` in `src/config/site.ts`.
2. Create a Cloudflare Turnstile widget, set `VITE_TURNSTILE_SITE_KEY`, store `TURNSTILE_SECRET` as a Worker secret, and configure `TURNSTILE_HOSTNAMES=jazicorn.dev`.
3. Enable Cloudflare Email Sending for `jazicorn.dev` and verify `hello@jazicorn.dev` as a destination address.

</details>

---

## Documentation

- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — Production design tokens, typography rules, route whisper washes, and WCAG 2.2 AA contrast audit.
- [`docs/TECH_STACK.md`](./docs/TECH_STACK.md) — Core stack choices, SSR/prerender boundaries for animation and 3D libraries, and architecture milestones.
- [`.env.example`](./.env.example) — Safe environment variable template for Turnstile and Contact email configuration.

---

<div align="center">
  <sub><code>:: J A Z I C O R N // S Y S T E M S &amp; I N T E R F A C E S ::</code></sub>
</div>

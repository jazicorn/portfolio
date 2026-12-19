<a id="top"></a>

<div align="center">

<a href="https://jazicorn.dev">
  <img src="./public/images/og-cover.jpg" alt="jazicorn.dev — Jasmine Anderson portfolio preview" width="840" />
</a>

<br />
<br />

# `J—A.` · jazicorn.dev

**Personal developer portfolio of Jasmine Anderson (Jazicorn)**<br />
Resilient web systems, WCAG 2.2 AA monochrome design tokens, rigged 3D mascot animation, editorial motion, and edge-first delivery.

<p>
  <a href="#overview">Overview</a> ·
  <a href="#3d-mascot--expression-cycle">3D Mascot</a> ·
  <a href="#design-palette--routes">Palette &amp; Routes</a> ·
  <a href="#architecture">Architecture</a> ·
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#getting-started">Getting Started</a> ·
  <a href="#environment--cloudflare-setup">Environment</a> ·
  <a href="#documentation">Docs</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-09090B?style=for-the-badge&logo=react&logoColor=F5B5E2" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7_Strict-09090B?style=for-the-badge&logo=typescript&logoColor=F5B5E2" alt="TypeScript 7 Strict" />
  <img src="https://img.shields.io/badge/Vite+-1.11-09090B?style=for-the-badge&logo=vite&logoColor=F5B5E2" alt="Vite+ 1.11" />
  <img src="https://img.shields.io/badge/TanStack_Start-1.170-09090B?style=for-the-badge&logoColor=F5B5E2" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Cloudflare_Workers-Edge-09090B?style=for-the-badge&logo=cloudflareworkers&logoColor=F5B5E2" alt="Cloudflare Workers" />
  <img src="https://img.shields.io/badge/Three.js_+_R3F-Rigged_GLB-09090B?style=for-the-badge&logo=threedotjs&logoColor=F5B5E2" alt="Three.js and React Three Fiber" />
  <img src="https://img.shields.io/badge/GSAP_+_Lenis-Motion-09090B?style=for-the-badge&logo=greensock&logoColor=F5B5E2" alt="GSAP and Lenis" />
  <img src="https://img.shields.io/badge/WCAG_2.2-AA_Verified-09090B?style=for-the-badge&labelColor=09090B&color=A8297A" alt="WCAG 2.2 AA Verified" />
</p>

</div>

---

## Overview

> **Project Status:** Feature-complete engineering build using temporary Figma visual-preview data. All routes (`Home`, `Work Index + Archive Slider`, `Case Study`, `Info`, `Contact + Sent Confirmation`, and `404`), global chrome, WCAG 2.2 AA design tokens, WebP media + OG/favicon metadata, GSAP + Lenis motion, the rigged 3D `.glb` Hero mascot stage, and the Contact backend (Turnstile + Cloudflare Email Service) are implemented; final personal content authoring and live Cloudflare secret/email onboarding remain before launch.

<table>
  <tr>
    <td width="50%" valign="top">
      <strong>Edge Prerendering &amp; Sitemap</strong><br />
      Configured in <a href="./vite.config.ts"><code>vite.config.ts</code></a> with <code>tanstackStart({ prerender: { enabled: true, crawlLinks: true, failOnError: true } })</code>, automatic <code>sitemap.xml</code>, and <code>@cloudflare/vite-plugin</code> targeting <a href="./cloudflare.config.ts"><code>cloudflare.config.ts</code></a>.
    </td>
    <td width="50%" valign="top">
      <strong>Rigged 3D Hero Mascot Ready (<code>.glb</code>)</strong><br />
      Lazy React Three Fiber stage (<a href="./src/components/home/HeroMascotStage.tsx"><code>HeroMascotStage.tsx</code></a>) wired with <code>GLTFLoader</code> + <code>AnimationMixer</code> + <code>RoomEnvironment</code> studio reflections, rendering the crisp static Option B mascot until a sculpted <code>public/models/jazicorn-mascot.glb</code> asset is supplied.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Editorial Motion &amp; Smooth Scroll</strong><br />
      Client-only GSAP + Lenis <code>ScrollTrigger</code> sync gated behind <code>prefers-reduced-motion</code>, with modal wheel isolation (<code>data-lenis-prevent</code>), offscreen/hidden-tab pausing, and clean route teardown.
    </td>
    <td width="50%" valign="top">
      <strong>WCAG 2.2 AA Token System</strong><br />
      Layered Vanilla CSS + CSS Modules (<code>@layer reset, tokens, base</code>) in <a href="./src/styles/tokens.css"><code>tokens.css</code></a> with self-hosted <code>@fontsource</code> fonts, sharp <code>0px</code> architecture, and verified contrast across every light, wash, and obsidian surface.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <strong>Fail-Closed Contact Backend</strong><br />
      <a href="./src/server/contactSubmit.ts"><code>contactSubmit.ts</code></a> validates fields and honeypot traps server-side, enforces canonical Cloudflare Turnstile <code>siteverify</code> (action + hostname allowlist), and dispatches transactional mail via Cloudflare's <code>EMAIL</code> binding.
    </td>
    <td width="50%" valign="top">
      <strong>Strict Vite+ Toolchain &amp; Lean Media</strong><br />
      Unified <code>vp</code> CLI (Rolldown, type-aware Oxlint, Oxfmt, Vitest), TypeScript 7 strict mode, <code>96.9%</code> smaller WebP artwork, Open Graph / Twitter Card metadata (<a href="./src/lib/seo.ts"><code>seo.ts</code></a>), and edge cache headers (<a href="./public/_headers"><code>public/_headers</code></a>).
    </td>
  </tr>
</table>

---

## 3D Mascot & Expression Cycle

The Home Hero renders the crisp Option B vinyl mascot ([`mascot-standing-hero.webp`](./public/images/mascot-standing-hero.webp)) today and includes a ready-to-activate React Three Fiber `.glb` + `AnimationMixer` stage ([`HeroMascotStage.tsx`](./src/components/home/HeroMascotStage.tsx)) designed to crossfade a sculpted, rigged `public/models/jazicorn-mascot.glb` across **Rest → Listening → Rest → Dancing → Rest → Mirror**:

<div align="center">
<table>
  <tr>
    <td align="center" width="25%">
      <img src="./public/images/mascot-standing-hero.webp" alt="Option B Rest pose" width="150" /><br />
      <strong><code>Rest</code></strong><br />
      <sub>Grounded standing stance, breath settle &amp; natural blink</sub>
    </td>
    <td align="center" width="25%">
      <img src="./public/images/mascot-chrome-headphones.webp" alt="Option B Listening to Music pose" width="150" /><br />
      <strong><code>Listening</code></strong><br />
      <sub>Chrome studio headphones, hand on earcup &amp; beat head-nod</sub>
    </td>
    <td align="center" width="25%">
      <img src="./public/images/mascot-mid-groove-dance.webp" alt="Option B Dancing pose" width="150" /><br />
      <strong><code>Dancing</code></strong><br />
      <sub>Streetwear 2-step knee groove, sneaker tap &amp; arm bounce</sub>
    </td>
    <td align="center" width="25%">
      <img src="./public/images/mascot-looking-mirror.webp" alt="Option B Looking in Mirror pose" width="150" /><br />
      <strong><code>Mirror</code></strong><br />
      <sub>Raised brushed-chrome hand mirror &amp; side-to-side head tilt</sub>
    </td>
  </tr>
</table>
</div>

---

## Design Palette & Routes

<div align="center">
  <img src="https://img.shields.io/badge/Canvas-%23FFFFFF-FFFFFF?style=flat-square&labelColor=09090B" alt="Canvas #FFFFFF" />
  <img src="https://img.shields.io/badge/Obsidian-%2309090B-09090B?style=flat-square&labelColor=52525B" alt="Obsidian #09090B" />
  <img src="https://img.shields.io/badge/Cool_Sakura-%23FBF2F9-FBF2F9?style=flat-square&labelColor=09090B" alt="Cool Sakura #FBF2F9" />
  <img src="https://img.shields.io/badge/Powder_Sky-%23EEF5FB-EEF5FB?style=flat-square&labelColor=09090B" alt="Powder Sky #EEF5FB" />
  <img src="https://img.shields.io/badge/Butter_Cream-%23FCF6E6-FCF6E6?style=flat-square&labelColor=09090B" alt="Butter Cream #FCF6E6" />
  <img src="https://img.shields.io/badge/Lilac_Mist-%23F2EDFA-F2EDFA?style=flat-square&labelColor=09090B" alt="Lilac Mist #F2EDFA" />
  <img src="https://img.shields.io/badge/Sakura_Swatch-%23F5CBE9-F5CBE9?style=flat-square&labelColor=09090B" alt="Sakura Swatch #F5CBE9" />
  <img src="https://img.shields.io/badge/Signal_Light-%23A8297A-A8297A?style=flat-square&labelColor=09090B" alt="Signal Light #A8297A" />
  <img src="https://img.shields.io/badge/Signal_Dark-%23F5B5E2-F5B5E2?style=flat-square&labelColor=09090B" alt="Signal Dark #F5B5E2" />
</div>

<br />

| Route         | Surface        | Whisper Wash             | Key Interactive & Visual Features                                                                                                                                           |
| :------------ | :------------- | :----------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`           | **Home**       | Cool Sakura (`#FBF2F9`)  | Blueprint rail hero, lazy rigged 3D `.glb` mascot stage (`[ \|\| PAUSE ]`), manifesto, 4 Selected Works, About teaser, expandable Archive ledger, closing CTA               |
| `/work`       | **Work Index** | Powder Sky (`#EEF5FB`)   | Topic filter rail, `[ ⊞ GRID ]`, `[ ≡ INDEX ]`, and full-screen dark `[ ◫ SLIDER ]` dialog with keyboard arrows & pointer-capture drag/scrub                                |
| `/work/$slug` | **Case Study** | Powder Sky (`#EEF5FB`)   | Breadcrumb rail, metadata ledger, Gallery Mat Cutout hero, 2-column narrative, Precision Viewfinder HUD architecture, secondary plates, outcomes ledger, next-case hand-off |
| `/about`      | **Info**       | Butter Cream (`#FCF6E6`) | Oversized `JZ` watermark, bio & quick facts, obsidian Principles band, Experience ledger, 3-column Capabilities & Stack, closing CTA                                        |
| `/contact`    | **Contact**    | Lilac Mist (`#F2EDFA`)   | Asymmetric Split Horizon form, inquiry type selector, active-focus Lilac wash, `⌘↵` submit, Turnstile widget, Gallery Mat `Sent Confirmation` state                         |
| `*`           | **404**        | Monochrome Mat           | Gallery Mat Cutout recovery state with links back to Home and Work Index                                                                                                    |

---

## Architecture

```mermaid
flowchart LR
  Build["Vite+ & TanStack Start Build"] --> Static["Prerendered HTML + WebP Assets + GLB Model + Sitemap"]
  Static --> Edge["Cloudflare Workers Edge Assets"]
  Edge --> Browser["Browser Hydration"]
  Browser --> Motion["Lazy Client GSAP + Lenis (Reduced-Motion Safe)"]
  Browser --> WebGL["Lazy R3F + GLTFLoader + AnimationMixer (.glb)"]
  Browser --> Form["/contact Inquiry Form + Turnstile Widget"]
  Form --> ServerFn["submitContactInquiry Server Function"]
  ServerFn --> Siteverify["Cloudflare Turnstile Siteverify"]
  Siteverify --> EmailBinding["Cloudflare Workers EMAIL (send-email) Binding"]
```

---

## Tech Stack

Full rationale and SSR/prerender boundary rules live in [`docs/TECH_STACK.md`](./docs/TECH_STACK.md).

| Layer              | Choice                                                                             | Role                                                                                                                                                  |
| :----------------- | :--------------------------------------------------------------------------------- | :---------------------------------------------------------------------------------------------------------------------------------------------------- |
| **UI**             | React 19                                                                           | Component architecture for a multi-page interactive portfolio.                                                                                        |
| **Routing & SSR**  | TanStack Start + TanStack Router                                                   | Strongly typed file-based routing with build-time static prerendering and Cloudflare Workers SSR / server functions.                                  |
| **Toolchain**      | Vite+ (`vp` CLI) + `pnpm` 12                                                       | Unified Rolldown bundler, Oxlint, Oxfmt, and Vitest workflow without separate ESLint/Prettier config sprawl.                                          |
| **Language**       | TypeScript 7 (strict)                                                              | Strict type-checking across routes, content catalogs, server functions, and motion state.                                                             |
| **Runtime & Edge** | Cloudflare Workers (`@cloudflare/vite-plugin` v2, `cloudflare.config.ts`)          | Serves prerendered static assets from the edge while supporting Workers server functions and `send-email` bindings via `cf`.                          |
| **Styling**        | Modern Vanilla CSS + CSS Modules + CSS custom properties                           | Zero-runtime external stylesheets organized with `@layer reset, tokens, base` and reduced-motion token overrides.                                     |
| **Motion & 3D**    | `gsap`, `@gsap/react`, `lenis`, `three`, `@react-three/fiber`, `@react-three/drei` | Lazy client-only GSAP + Lenis `ScrollTrigger` editorial choreography and R3F rigged `.glb` stage (`GLTFLoader`, `AnimationMixer`, `RoomEnvironment`). |
| **Bot & Mail**     | Cloudflare Turnstile + Cloudflare Email Sending                                    | Explicit widget + canonical server-side `siteverify` gating transactional mail sent via the Workers `EMAIL` binding.                                  |
| **Testing**        | Vite+ Vitest (`vp test`)                                                           | Focused unit testing for pure content validation, metadata/SEO, state transitions, motion/3D math, Turnstile verification, and email building.        |

<details>
<summary><strong>Project Structure</strong> (expand directory tree)</summary>

```text
.
├── .env.example           # Safe template for Turnstile & Contact email configuration
├── cloudflare.config.ts   # Typed Cloudflare Worker configuration & EMAIL binding
├── docs/
│   ├── DESIGN_SYSTEM.md   # Production design tokens, typography, WCAG AA audit & 3D .glb contract
│   └── TECH_STACK.md      # Technical stack decisions and architecture notes
├── package.json           # Scripts, engine requirements, and dependencies
├── pnpm-workspace.yaml    # Vite+ / Vitest override pins and build settings
├── public/
│   ├── _headers           # Edge security headers and cache rules (/assets, /images, /icons, /models)
│   ├── favicon.svg        # Monochrome + cool sakura monogram favicon
│   ├── icons/             # Architectural SVG accents and archive slider wavefields
│   └── images/            # Optimized WebP mascot renders and og-cover.jpg
├── src/
│   ├── components/        # Global chrome, 404, motion boundaries, and route sections (home, work, case-study, info, contact)
│   ├── config/            # Site-wide metadata, asset/model paths, and named route constants
│   ├── content/           # Typed project/profile catalogs, validation, and unit tests
│   ├── lib/               # Pure UI state, formatting, SEO, dialog hooks, and unit tests
│   ├── motion/            # GSAP/Lenis choreography, 3D clip/fit math, capabilities, and tests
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

### Available Commands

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
<summary><strong>Environment Variables &amp; Production Checklist</strong> (see <code>.env.example</code>)</summary>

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

- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — Production design tokens, typography rules, route whisper washes, WCAG 2.2 AA contrast audit, and 3D `.glb` mascot contract.
- [`docs/TECH_STACK.md`](./docs/TECH_STACK.md) — Core stack choices, SSR/prerender boundaries for animation and 3D libraries, and architecture milestones.
- [`.env.example`](./.env.example) — Safe environment variable template for Turnstile and Contact email configuration.

---

<div align="center">
  <sub><code>:: J A Z I C O R N // S Y S T E M S &amp; I N T E R F A C E S ::</code></sub>
  <br />
  <sub><a href="#top">Back to top ↑</a></sub>
</div>

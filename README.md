<a id="top"></a>

<div align="center">

<a href="https://jazicorn.dev">
  <img src="./public/images/og-cover.jpg" alt="jazicorn.dev — Jasmine Anderson portfolio preview" width="840" />
</a>

<br />
<br />

# `J—A.` · jazicorn.dev

**Personal developer portfolio of Jasmine Anderson (Jazicorn)**

<p>
  <a href="https://jazicorn.dev"><strong>Visit jazicorn.dev ↗</strong></a>
</p>

<p>
  <a href="#tech-stack">Tech Stack</a> ·
  <a href="#quick-start">Quick Start</a> ·
  <a href="#environment--cloudflare">Environment</a> ·
  <a href="#documentation">Docs</a>
</p>

<p>
  <img src="https://img.shields.io/badge/React-19-09090B?style=for-the-badge&logo=react&logoColor=F5B5E2" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-7_Strict-09090B?style=for-the-badge&logo=typescript&logoColor=F5B5E2" alt="TypeScript 7 Strict" />
  <img src="https://img.shields.io/badge/TanStack_Start-1.170-09090B?style=for-the-badge&logoColor=F5B5E2" alt="TanStack Start" />
  <img src="https://img.shields.io/badge/Cloudflare_Workers-Edge-09090B?style=for-the-badge&logo=cloudflareworkers&logoColor=F5B5E2" alt="Cloudflare Workers" />
</p>

</div>

---

## Tech Stack

| Layer              | Choice                                                                      | Role                                                                                                                                                 |
| :----------------- | :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------- |
| **UI**             | React 19                                                                    | Component architecture across portfolio views and interactive overlays.                                                                              |
| **Routing & SSR**  | TanStack Start + TanStack Router                                            | Typed file-based routing, static build-time prerendering, sitemap generation, and server functions.                                                  |
| **Toolchain**      | Vite+ (`vp` CLI) + `pnpm` 12                                                | Unified Rolldown bundler, type-aware Oxlint, Oxfmt, and Vitest runner.                                                                               |
| **Language**       | TypeScript 7 (strict)                                                       | Strict static typing across routes, content schemas, server functions, and motion state.                                                             |
| **Runtime & Edge** | Cloudflare Workers (`@cloudflare/vite-plugin` v2, `cloudflare.config.ts`)   | Static edge assets, server functions, and prebuilt deployments via `cf`.                                                                             |
| **Styling**        | Modern Vanilla CSS + CSS Modules                                            | Zero-runtime layered stylesheets (`@layer reset, tokens, base`) and self-hosted `@fontsource` fonts.                                                 |
| **Motion & Media** | `gsap`, `@gsap/react`, `lenis`, `three` / `@react-three/fiber`, HTML5 Video | Client-only GSAP + Lenis choreography, lazy React Three Fiber WebGL stages, and optimized looping mascot clips with reduced-motion static fallbacks. |
| **Bot & Mail**     | Cloudflare Turnstile + Cloudflare Email Sending                             | Form mode only: server-side `siteverify` verification gates delivery via the Workers `EMAIL` binding.                                                |
| **Testing**        | Vite+ Vitest (`vp test`)                                                    | Unit tests for content validation, SEO metadata, UI state, motion math, Turnstile verification, and email building.                                  |

---

## Quick Start

**Prerequisites:** Node.js `>= 24.0.0` and `pnpm` `12.x` (`packageManager: pnpm@12.5.1`). Cloudflare Workers local runtime (`dev:cf` / `build` via Miniflare) requires macOS 13.5+ or Linux with glibc 2.35+.

```bash
pnpm install
pnpm run dev
```

| Command                    | Description                                                                           |
| :------------------------- | :------------------------------------------------------------------------------------ |
| `pnpm run dev`             | Start the local Vite+ Node.js development server (`vp dev`).                          |
| `pnpm run dev:cf`          | Start the local dev server inside the Cloudflare Workers runtime (`CF_DEV=1 vp dev`). |
| `pnpm run build`           | Build and prerender the Cloudflare Workers bundle (`vp build`).                       |
| `pnpm run check`           | Run formatting, type-aware linting, and type checks (`vp check`).                     |
| `pnpm run test`            | Run Vitest unit tests (`vp test`).                                                    |
| `pnpm run routes:generate` | Regenerate `src/routeTree.gen.ts` (`tsr generate`).                                   |
| `pnpm run deploy`          | Build and publish to Cloudflare with an installed CLI (`cf deploy`).                  |

<details>
<summary><strong>Project Structure</strong></summary>

```text
.
├── .env.example           # Safe template for Turnstile & Contact email configuration
├── cloudflare.config.ts   # Typed Cloudflare Worker configuration & EMAIL binding
├── docs/
│   ├── DEPLOYMENT.md      # Cloudflare Email Routing/Sending, Turnstile, deploy & rollback runbook
│   ├── DESIGN_SYSTEM.md   # Design tokens, typography, WCAG AA contrast & Hero mascot media contract
│   ├── SEO.md             # Search visibility, entity model, off-repo checklist & known gaps
│   └── TECH_STACK.md      # Stack rationale and SSR/prerender boundaries
├── public/                # Edge _headers, favicon suite (.ico/PNGs), robots.txt, SVG icons, WebP artwork, and mascot videos
├── src/
│   ├── components/        # Chrome, Obsidian Curtain preloader, status views, motion/3D boundaries, and route sections
│   ├── config/            # Site metadata, asset paths, and route constants
│   ├── content/           # Typed project/profile catalogs, validation, and tests
│   ├── lib/               # Pure UI/preloader state, formatting, SEO/JSON-LD, dialog/controller hooks, and tests
│   ├── motion/            # GSAP/Lenis choreography, stage playback state, and tests
│   ├── routes/            # TanStack file-based routes
│   ├── server/            # Contact server function, Turnstile verify, Email builder, and tests
│   ├── styles/            # Layered reset, self-hosted fonts, tokens, and global CSS
│   ├── router.tsx         # TanStack Router factory
│   └── routeTree.gen.ts   # Generated route tree
├── tsconfig.json          # Strict TypeScript compiler configuration
└── vite.config.ts         # Vite+, TanStack Start, Cloudflare, lint, fmt, and test config
```

</details>

---

## Environment & Cloudflare

`pnpm run dev` needs no credentials. The launch configuration in [`src/config/site.ts`](./src/config/site.ts) uses `contactMode: 'email'`. Visitors can email or copy `jazicorndev@gmail.com`. The Worker rejects submissions and needs no Turnstile or Email Sending setup.

For production, configure `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions secrets. Run **Deploy** manually on `main` to build, validate and deploy the same Worker output. Follow the [launch runbook](./docs/DEPLOYMENT.md) for domain setup, acceptance and rollback.

To restore the form and `hello@jazicorn.dev`, complete the runbook’s email and Turnstile setup, switch to `contactMode: 'form'`, rebuild and redeploy. Form builds require the public `VITE_TURNSTILE_SITE_KEY`. The private `TURNSTILE_SECRET` belongs on the Worker. Local Node development supports preview submissions without delivery.

---

## Documentation

- [`docs/TECH_STACK.md`](./docs/TECH_STACK.md) — Architecture decisions, SSR/prerender rules, and milestone notes.
- [`docs/DESIGN_SYSTEM.md`](./docs/DESIGN_SYSTEM.md) — Design tokens, typography, WCAG 2.2 AA contrast audit, and Hero mascot media contract.
- [`docs/DEPLOYMENT.md`](./docs/DEPLOYMENT.md) — Cloudflare Email Routing/Sending, Turnstile, GitHub Actions deploy, and rollback runbook.
- [`docs/SEO.md`](./docs/SEO.md) — Search visibility, the Jazicorn entity model, the off-repo checklist, and known gaps.
- [`.env.example`](./.env.example) — Safe environment variable template.
- [`LICENSE`](./LICENSE) — All Rights Reserved (`© 2026 Jasmine Anderson`).

---

<div align="center">
  <sub><code>:: J A Z I C O R N // S Y S T E M S &amp; I N T E R F A C E S ::</code></sub>
  <br />
  <sub><a href="#top">Back to top ↑</a></sub>
</div>

# jazicorn.dev

Personal developer portfolio of **Jasmine Anderson (Jazicorn)** — [jazicorn.dev](https://jazicorn.dev).

> **Project Status:** Active development. The React, Vite+, TanStack Start, TypeScript, and Cloudflare Workers baseline is scaffolded while visual design tokens, typography, and interactive sections are being built out.

---

## Architecture & Tech Stack

This repository prioritizes lean bundles, strict type safety, and edge-first static delivery with full Workers SSR capability when dynamic routes are needed. Full rationale and architecture notes live in [`docs/TECH_STACK.md`](./docs/TECH_STACK.md).

| Layer              | Choice                                                                             | Role                                                                                                                           |
| ------------------ | ---------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| **UI**             | React 19                                                                           | Component architecture for a multi-page interactive portfolio.                                                                 |
| **Routing & SSR**  | TanStack Start + TanStack Router                                                   | Strongly typed file-based routing with build-time static prerendering and Cloudflare Workers SSR support.                      |
| **Toolchain**      | Vite+ (`vp` CLI) + `pnpm` 12                                                       | Unified Rolldown bundler, Oxlint, Oxfmt, and Vitest workflow without separate ESLint/Prettier config sprawl.                   |
| **Language**       | TypeScript 7 (strict)                                                              | Strict type-checking across routes, configuration, and helper modules.                                                         |
| **Runtime & Edge** | Cloudflare Workers (`@cloudflare/vite-plugin` v2, `cloudflare.config.ts`)          | Serves prerendered static assets from the edge while keeping Workers runtime support available via `cf`.                       |
| **Styling**        | Modern Vanilla CSS + CSS Modules + CSS custom properties                           | Zero-runtime external stylesheets organized with `@layer reset, tokens, base` and reduced-motion token overrides.              |
| **Motion & 3D**    | `gsap`, `@gsap/react`, `lenis`, `three`, `@react-three/fiber`, `@react-three/drei` | Installed for upcoming editorial motion and WebGL scenes, reserved behind client-only / lazy boundaries with static fallbacks. |
| **Testing**        | Vite+ Vitest (`vp test`)                                                           | Focused unit testing for pure logic, metadata formatting, and state transitions.                                               |

---

## Engineering Highlights

- **Edge Prerendering:** Configured in [`vite.config.ts`](./vite.config.ts) with `tanstackStart({ prerender: { enabled: true, crawlLinks: true, failOnError: true } })` and `@cloudflare/vite-plugin` targeting the Worker defined in [`cloudflare.config.ts`](./cloudflare.config.ts).
- **Strict Static Analysis:** [`tsconfig.json`](./tsconfig.json) enables `strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`, `noUnusedParameters`, and `verbatimModuleSyntax`, paired with type-aware Oxlint rules and `vite-plus/prefer-vite-plus-imports` in [`vite.config.ts`](./vite.config.ts).
- **Centralized Metadata & SEO:** Route titles, descriptions, and canonical URLs are generated through pure helpers in [`src/lib/seo.ts`](./src/lib/seo.ts) using constants in [`src/config/site.ts`](./src/config/site.ts), covered by unit tests in [`src/lib/seo.test.ts`](./src/lib/seo.test.ts).
- **Accessible Baseline:** Layered base styles in [`src/styles/global.css`](./src/styles/global.css) and [`src/styles/tokens.css`](./src/styles/tokens.css) establish `:focus-visible` outlines, `prefers-reduced-motion: reduce` duration overrides, and custom 404 handling via [`src/components/NotFoundView.tsx`](./src/components/NotFoundView.tsx).

---

## Project Structure

```text
.
├── cloudflare.config.ts   # Typed Cloudflare Worker configuration
├── docs/
│   └── TECH_STACK.md      # Technical stack decisions and architecture notes
├── package.json           # Scripts, engine requirements, and dependencies
├── pnpm-workspace.yaml    # Vite+ / Vitest override pins and build settings
├── src/
│   ├── components/        # Reusable UI views (e.g., NotFoundView)
│   ├── config/            # Site-wide metadata and named route constants
│   ├── lib/               # Pure utilities and Vitest unit tests
│   ├── routes/            # TanStack file-based routes and CSS Modules
│   ├── styles/            # Layered reset, tokens, and global stylesheets
│   ├── router.tsx         # TanStack Router factory configuration
│   └── routeTree.gen.ts   # Generated route tree (updated via routes:generate)
├── tsconfig.json          # Strict TypeScript compiler configuration
└── vite.config.ts         # Vite+, TanStack Start, Cloudflare, lint, fmt, and test config
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 24.0.0`
- **pnpm** `12.x` (`packageManager: pnpm@12.5.1`)
- **Cloudflare CLI (`cf`)** if deploying to Cloudflare Workers

### Local Development

```bash
pnpm install
pnpm run dev
```

### Available Scripts

| Command                    | Description                                                       |
| -------------------------- | ----------------------------------------------------------------- |
| `pnpm run dev`             | Start the local Vite+ Node.js development server (`vp dev`).      |
| `pnpm run dev:cf`          | Start the local dev server inside the Cloudflare Workers runtime. |
| `pnpm run build`           | Build and prerender the Cloudflare Workers bundle (`vp build`).   |
| `pnpm run check`           | Run formatting, type-aware linting, and type checks (`vp check`). |
| `pnpm run lint`            | Run Oxlint with type-aware checks (`vp lint`).                    |
| `pnpm run format`          | Format repository files with Oxfmt (`vp fmt`).                    |
| `pnpm run format:check`    | Check formatting without modifying files (`vp fmt --check`).      |
| `pnpm run test`            | Run Vitest unit tests (`vp test`).                                |
| `pnpm run routes:generate` | Regenerate `src/routeTree.gen.ts` (`tsr generate`).               |
| `pnpm run deploy`          | Deploy the Worker via Cloudflare CLI (`cf deploy`).               |

---

## Documentation

- [`docs/TECH_STACK.md`](./docs/TECH_STACK.md) — Core stack choices, SSR/prerender boundaries for animation and 3D libraries, and upcoming architecture milestones.

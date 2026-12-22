# Tech Stack & Architecture Notes

> **Status:** Complete engineering and Figma visual implementation on React 19, Vite+ 1.11, TanStack Start 1.170, `@cloudflare/vite-plugin` 2.1 (`cloudflare.config.ts`), TypeScript 7, and `pnpm` 12 — including all routes (`Home`, `Work Index + Archive Slider`, `Case Study`, `Info`, `Contact + Sent Confirmation`, and custom `404`/`500`/`403`/`503` status views), global chrome (`SiteHeader`, `NavigationOverlay`, `SiteFooter`, and the once-per-session Obsidian Curtain `SitePreloader`), WCAG 2.2 AA design tokens, self-hosted fonts, WebP-optimized assets, favicon + Open Graph + JSON-LD (`WebSite` / `Person` / `ProfilePage`) metadata, lazy GSAP + Lenis editorial motion, seamless **Google Flow** HTML5 `.webm`/`.mp4` mascot video stages (`HeroMascotVideoStage` + `MascotClipStage`), lazy React Three Fiber / Three.js WebGL stages (`ArchitectureStackScene`, `WorkSliderScene`), real profile & `jazicorn.dev` case study content, and an optional Contact backend. Launch uses email-only Contact. Turnstile and Email Sending setup are deferred until form activation.

This document records the approved baseline technical stack, rationale, and implementation notes for **`jazicorn.dev`**.

---

## Core Stack Decisions

| Layer                         | Decision                                                                                                   | Rationale & Scope                                                                                                                                                                                                                                                                                                                                                                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **UI Library**                | React                                                                                                      | Component model for a multi-page interactive portfolio.                                                                                                                                                                                                                                                                                                                                                                                     |
| **Routing & Rendering**       | TanStack Start / TanStack Router                                                                           | Strongly typed multi-page routing with static prerendering at build time, while preserving Workers SSR / server-function capability if dynamic routes are needed later.                                                                                                                                                                                                                                                                     |
| **Build & Toolchain**         | Vite + **Vite+** (`vp` CLI)                                                                                | Unified toolchain (Vite + Rolldown, Oxlint, Oxfmt, Vitest, `vp check`) that avoids fragmented ESLint/Prettier/bundler configuration.                                                                                                                                                                                                                                                                                                        |
| **Language**                  | TypeScript (strict)                                                                                        | Type safety across routes, structured data, and UI props.                                                                                                                                                                                                                                                                                                                                                                                   |
| **Package Manager**           | `pnpm`                                                                                                     | Fast, deterministic dependency management compatible with Vite+ (`vp`).                                                                                                                                                                                                                                                                                                                                                                     |
| **Hosting & Runtime**         | Cloudflare Workers (`@cloudflare/vite-plugin` v2 + `cloudflare.config.ts` / `cf`)                          | Serves prerendered static assets from Cloudflare's edge at zero compute cost per request, with Workers runtime support when server routes are needed. Optional `@cloudflare/oxlint-config/vite-plus` preset for Workers-aware linting.                                                                                                                                                                                                      |
| **Styling**                   | Modern Vanilla CSS + CSS Modules + CSS custom properties                                                   | Zero-runtime external stylesheets aligned with art-directed layouts, design tokens, `@layer`, native nesting, container queries, and `oklch()`.                                                                                                                                                                                                                                                                                             |
| **Motion & Smooth Scroll**    | `gsap` + `@gsap/react` + `lenis`                                                                           | Level 1 micro-interactions stay pure CSS; GSAP (`ScrollTrigger`, `SplitText`, `ScrambleTextPlugin`, `Observer`, `Draggable`, `InertiaPlugin`) + Lenis (`lenis/react`) drive editorial choreography and smooth scrolling, with `prefers-reduced-motion: reduce` fallbacks.                                                                                                                                                                   |
| **Mascot Media & 3D WebGL**   | HTML5 Video (**Google Flow** `.webm`/`.mp4`) + `three` / `@react-three/fiber` v9 / `@react-three/drei` v10 | Seamless looping Option B mascot clips (`HeroMascotVideoStage`, `MascotClipStage`) paired with two lazy client-only R3F WebGL stages (`ArchitectureStackScene` isometric 3D layer stack and `WorkSliderScene` curved 3D exhibition ribbon) isolated behind `WebGLStageBoundary` with procedural `<Lightformer>` lighting and static/reduced-motion fallbacks. Raw uncropped video clips live outside `public/` under `assets/video-clips/`. |
| **Structured Data & Content** | Typed `.ts` modules (initial) → **MDX** (planned future addition)                                          | Start lightweight with strongly typed `.ts` modules for portfolio entries; add MDX later for long-form case studies or writing without rewriting routes.                                                                                                                                                                                                                                                                                    |
| **Testing**                   | Vite+ built-in Vitest (`vp test`) only                                                                     | Keep the test stack lean initially—no `@testing-library/react` or Playwright for now. Unit-test pure logic and state transitions; verify DOM, keyboard, focus, responsive layout, and reduced motion manually in the browser.                                                                                                                                                                                                               |

---

## Architecture & Implementation Notes

### 1. SSR / Prerender Boundaries for Signature Animation Libraries

Because **TanStack Start** prerenders routes in the Cloudflare Worker environment, any browser-dependent visual or animation library (WebGL, Canvas, shaders, DOM-measuring motion) must be isolated behind:

- client-only boundaries and/or lazy dynamic imports; and
- a complete, usable static fallback rendered before hydration or when JavaScript/WebGL is unavailable.

This keeps initial JavaScript bundles lean, prevents server/prerender runtime failures, and satisfies:

- [`.codex/engineering/REACT_CONVENTIONS.md`](../.codex/engineering/REACT_CONVENTIONS.md) (Section 1: Rendering and Hydration)
- [`.codex/design/MOTION.md`](../.codex/design/MOTION.md) (Level 3 — Signature)

Each page uses [`useRouteMotion`](../src/motion/useRouteMotion.ts) to start GSAP after React commits the page. `SiteShell` provides the shared `<main>` ref, but its mount does not signal that the lazy route has hydrated. Starting GSAP from the shell can change server-rendered styles before React checks them. The page owns cleanup when its content key changes, it unmounts, or reduced motion is enabled.

**Three.js clock migration:** React Three Fiber 9.8.2 constructs `THREE.Clock` when it creates a canvas. Three.js has deprecated that constructor since r183. Changing the scenes' reads of `state.clock.elapsedTime` alone cannot remove the warning. [Upstream tracks removal in Fiber v10](https://github.com/pmndrs/react-three-fiber/issues/3741). When stable Fiber and Drei releases support the migration together, update both scenes to the supported timing API and verify pause, resume, and static fallback behavior.

### 2. Vite+ Script & Verification Alignment

Vite+ consolidates linting, formatting, type-checking, and testing under `vp` (`vp dev`, `vp check`, `vp test`, `vp build`) instead of separate ESLint and Prettier setups.

- `package.json` scripts are wired directly to `vp` commands (`dev`, `build`, `check`, `lint`, `format`, `format:check`, `test`), with `routes:generate` (`tsr generate`) available to regenerate `src/routeTree.gen.ts` without starting a dev server or build.
- `pnpm-workspace.yaml` pins `vite@*` and `vitest@*` overrides to the versions bundled by `vite-plus` so all plugins share a single Vite+/Vitest instance.
- Test files import test utilities from `vite-plus/test` rather than `vitest` directly, enforced via `vite-plus/prefer-vite-plus-imports` in `vite.config.ts`.
- Optional `@cloudflare/oxlint-config/vite-plus` can be evaluated later if Workers-specific lint rules are needed.

### 3. Future-Proofing Structured Content for MDX

Keep route components consuming typed content loader/query interfaces rather than importing raw inline data structures everywhere. When MDX is introduced later, new long-form content can plug into the same content layer without refactoring page layouts or routing.

### 4. Search and sharing

[Route metadata](../src/lib/seo.ts) supplies each public page's title, description, canonical URL and social cards. The [JSON-LD graphs](../src/lib/structuredData.ts) connect the `WebSite` to its `Person` author. Published case studies add an `Article` and a `BreadcrumbList`. The portfolio preview represents the website, not a portrait of its author.

[Prerendering and sitemap generation](../vite.config.ts) use the same [explicit page list](../src/lib/prerender.ts): the static `ROUTES` and published, routable case studies. Register new public static pages in `ROUTES`. Automatic discovery and link crawling are disabled to avoid duplicate index paths and non-page links. Missing pages and unpublished projects return a router 404 with `noindex` and no canonical link.

### 5. Testing Scope

Follow [`.codex/engineering/TEST_GUIDELINES.md`](../.codex/engineering/TEST_GUIDELINES.md):

- Use built-in Vitest (`vp test`) for pure data transformations, validation, and stateful transitions modeled as pure functions.
- Do not add `@testing-library/react` or Playwright unless a future phase explicitly calls for them.

### 6. Cloudflare Workers Changes

Any routing, header, binding, asset handling, or deployment configuration must follow [`.codex/engineering/CLOUDFLARE_WORKERS_CHANGE_CHECKLIST.md`](../.codex/engineering/CLOUDFLARE_WORKERS_CHANGE_CHECKLIST.md).

- TanStack Start writes folder indexes. [`cloudflare.config.ts`](../cloudflare.config.ts) uses `drop-trailing-slash` to serve them at the sitemap and canonical URLs. `notFoundHandling: 'none'` leaves unmatched requests to the router’s custom `404`.
- The [shared build action](../.github/actions/build/action.yml) runs `pnpm run build` and validates the prebuilt output with a pinned `cf` CLI. The manual `main` deployment reuses that output so the public configuration cannot change between validation and upload.
- Worker logs remain enabled. Tracing samples 5% of Worker requests, and query strings are redacted in logs and traces. Contact failures log the failed operation without raw exceptions, tokens or message content.

---

## Open / Deferred Placeholders

These items are intentionally left open and will be populated in follow-up passes:

- **Signature Animation, Mascot Video & 3D WebGL (Implemented):** `gsap` (`^3.15.1`), `@gsap/react` (`^2.1.2`), `lenis` (`^1.3.31`), `three` (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), and `@react-three/drei` (`^10.7.9`), plus seamless looping **Google Flow** Option B mascot animations (`public/videos/hero-mascot-loop.{webm,mp4}` and `public/videos/mascot/*.{webm,mp4}`). Lazy GSAP + Lenis `ScrollTrigger` sync (`SmoothScrollProvider`, `useRouteMotion`), video stages (`HeroMascotVideoStage`, `MascotClipStage`), and lazy R3F WebGL stages (`ArchitectureStackScene`, `WorkSliderScene` inside `WebGLStageBoundary` with `requireWebGL2={true}` and procedural studio lighting) automatically fall back to complete static views during SSR, reduced motion, missing WebGL 2, or error states.
- **Fonts, Icons & Media (Implemented):** Self-hosted `@fontsource-variable/dm-sans`, `@fontsource/instrument-serif` (400 italic), and `@fontsource/ibm-plex-mono` (400/500/600) live in `src/styles/fonts.css`. Local Figma SVG accents live in `public/icons/`, WebP-optimized mascot/brand assets (`96.9%` smaller than originals) and `og-cover.jpg` live in `public/images/`, and the `02` Mascot Head favicon suite (`public/favicon.ico`, `public/favicon-32x32.png`, `public/favicon-16x16.png`, `public/favicon-96x96.png`, `public/apple-touch-icon.png`) is wired in `src/routes/__root.tsx`. The 96×96 PNG is the square, 48px-multiple size Google renders in search results.
- **Contact form activation (deferred):** [`SITE_CONTACT`](../src/config/site.ts) controls public links, the form, server submissions and Worker bindings at build time. Email mode exposes `jazicorndev@gmail.com` and rejects submissions before verification or delivery. Form builds require `VITE_TURNSTILE_SITE_KEY`; [`submitContactInquiry`](../src/server/contactSubmit.ts) verifies tokens using the Worker secret and delivers via the destination-restricted `EMAIL` binding. Only development supports preview submissions without the secret and binding. See the [activation steps](./DEPLOYMENT.md#3-restore-the-contact-form).

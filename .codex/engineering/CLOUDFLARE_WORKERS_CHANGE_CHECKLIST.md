# Cloudflare Workers Change Checklist

## Purpose

Use this checklist whenever a change affects how `jazicorn.dev` is built, routed, configured, deployed, or recovered on Cloudflare Workers / Cloudflare Pages.

If a task does not touch Cloudflare routing, bindings, headers, environment configuration, or deployment, treat this checklist as not applicable.

## When This Checklist Applies

Review the relevant sections when a change affects:

- a URL, route, redirect, custom domain, or hostname;
- static asset routing, cache headers, or custom `404` handling;
- Worker bindings, environment variables, secrets, compatibility date, or compatibility flags;
- Wrangler configuration (`wrangler.jsonc` / `wrangler.toml`) or Cloudflare Vite/Astro adapter setup;
- CI deployment permissions or rollback behavior.

## Before Editing

1. Identify every affected route, binding, header, and environment surface.
2. Confirm whether the change requires dashboard/provider-side updates (DNS, secrets, custom domains) outside the repo.
3. Never place secrets in `wrangler.jsonc`, `PUBLIC_` variables, client bundles, or generated static assets.

## Routes, Headers, and Assets

- Keep public portfolio routes fast, cacheable with intentional headers, and accessible without unnecessary Worker execution.
- Ensure unknown routes return a clean custom `404`.
- Confirm source maps, private notes, or unlicensed reference assets are excluded from published static output.
- Preserve redirects and canonical URLs if changing any route paths or domains.

## Bindings, Variables, and Secrets

- Keep local secrets in ignored local files (`.env.local`, `.dev.vars`) and commit only safe templates (`.env.example`).
- Pin Node.js and package manager versions intentionally and do not work around runtime mismatches by switching versions silently.

## Local Execution Boundary

Do not run Wrangler, Miniflare, Cloudflare Preview, `workerd`, or remote deploy commands unless the developer explicitly requests the exact command for the current task. Report developer-owned or CI-only Cloudflare checks explicitly as `Not run — developer-owned verification`.

## Deployment & Rollback Gate

Before deploying:

1. Verify target branch, Cloudflare account, and environment.
2. Ensure applicable type checks, lint, and build checks pass.
3. Verify the deployed site across desktop/mobile viewports, custom `404`, redirects, and external links.
4. Know the previous known-good deployment so rollback is one step if needed.

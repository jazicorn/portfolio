# Cloudflare Deployment & Launch Runbook

This runbook covers the one-time Cloudflare account setup, GitHub Actions deployment, post-deploy verification, and rollback steps for **`jazicorn.dev`**.

Worker runtime configuration lives in [`cloudflare.config.ts`](../cloudflare.config.ts); static cache and security headers live in [`public/_headers`](../public/_headers).

---

## 1. Email Architecture (`$0/mo` on Cloudflare Free)

| Role                                                            | Address                                                    | Cloudflare Service                                           |
| --------------------------------------------------------------- | ---------------------------------------------------------- | ------------------------------------------------------------ |
| Public contact display & direct inbox                           | `hello@jazicorn.dev` → forwards to `jazicorndev@gmail.com` | **Cloudflare Email Routing** (Free)                          |
| Contact form sender (`CONTACT_FROM_EMAIL`)                      | `no-reply@jazicorn.dev`                                    | **Cloudflare Email Sending** (Free to verified destinations) |
| Contact form destination (`CONTACT_TO_EMAIL` & `EMAIL` binding) | `jazicorndev@gmail.com`                                    | Verified destination address                                 |

### One-time Email setup

1. **Verify `jazicorndev@gmail.com` as a destination address:**
   - Dashboard: **Compute & AI → Email Service → Email Routing → Destination Addresses → Add** (or run `npx wrangler email routing addresses create jazicorndev@gmail.com`).
   - Click the confirmation link sent to `jazicorndev@gmail.com`.
2. **Enable Email Routing for `hello@jazicorn.dev`:**
   - Dashboard: **Email Routing → Routing Rules → Create address**: `hello@jazicorn.dev` → **Send to an email** → `jazicorndev@gmail.com`.
3. **Onboard `jazicorn.dev` for Email Sending (`no-reply@jazicorn.dev`):**
   - Dashboard: **Compute & AI → Email Service → Email Sending → Onboard Domain → `jazicorn.dev` → Add records and onboard** (or run `npx wrangler email sending enable jazicorn.dev`).
   - Confirm SPF and DKIM records show verified (`npx wrangler email sending dns get jazicorn.dev`).

---

## 2. Cloudflare Turnstile Setup

1. Create a **Managed** Turnstile widget in Cloudflare Dashboard (**Turnstile → Add widget**):
   - **Hostnames:** `jazicorn.dev` (plus `localhost` and `127.0.0.1` if you also want live widget testing locally; production verification in `cloudflare.config.ts` strictly enforces `TURNSTILE_HOSTNAMES=jazicorn.dev`).
2. Record the public **Site Key** (`VITE_TURNSTILE_SITE_KEY`).
3. Store the **Secret Key** on the `jazicorn-dev` Worker without committing it:

   ```bash
   npx wrangler secret put TURNSTILE_SECRET --name jazicorn-dev
   ```

   _(First-time deploy creates the `jazicorn-dev` Worker if it does not exist yet; run `secret put` right after initial creation, or upload secrets via `cf deploy --secrets-file <path>`.)_

---

## 3. GitHub Actions Deployment (`.github/workflows/deploy.yml`)

Configure these values in **GitHub Repository → Settings → Secrets and variables → Actions**:

- **Variables**
  - `VITE_TURNSTILE_SITE_KEY` — public Turnstile widget site key baked into the client bundle at build time.
- **Secrets**
  - `CLOUDFLARE_API_TOKEN` — Cloudflare API token with **Workers Scripts: Edit** and **Account Settings: Read** (plus **Zone/DNS** permissions if managing custom domains via CLI).
  - `CLOUDFLARE_ACCOUNT_ID` — your target Cloudflare Account ID.

Trigger a deploy manually via **GitHub Actions → Deploy → Run workflow** (`main` branch). The workflow runs `pnpm run check`, `pnpm test`, `pnpm run build`, and `npx --yes cf deploy`.

### Custom Domain Cutover

Once `jazicorn.dev` is active in your Cloudflare account:

- Attach `jazicorn.dev` (and optional `www.jazicorn.dev` redirect) under **Workers & Pages → `jazicorn-dev` → Settings → Domains & Routes**, or add `domains: ['jazicorn.dev']` to [`cloudflare.config.ts`](../cloudflare.config.ts).

---

## 4. Post-Deploy Acceptance Checklist

- [ ] Verify `/`, `/work`, `/work/jazicorn-dev`, `/about`, and `/contact` load cleanly across desktop and mobile viewports.
- [ ] Visit an unmatched path (e.g. `/missing-route`) and confirm the custom `404` Gallery Mat page renders with the animated mascot clip and working recovery links.
- [ ] Verify `/robots.txt`, `/sitemap.xml`, favicons, and `og:image` (`/images/og-cover.jpg`).
- [ ] Confirm response headers from `public/_headers` (`X-Content-Type-Options`, `X-Frame-Options`, `Cache-Control` on `/assets/*`, `/images/*`, `/videos/*`).
- [ ] Submit a real inquiry through `/contact`, verify Turnstile passes, confirm `no-reply@jazicorn.dev` delivers to `jazicorndev@gmail.com` with `Reply-To` set to the sender, and confirm emailing `hello@jazicorn.dev` directly forwards to `jazicorndev@gmail.com`.
- [ ] Spot-check WebGL scenes (`/`, `/work/jazicorn-dev`, `/work` Slider), HTML5 mascot video loops, keyboard navigation (`Tab`, `M`, `C`, `Esc`), and `prefers-reduced-motion: reduce`.

---

## 5. Versioning & Manual Releases (Commitizen)

Semantic versioning and changelog generation use [Commitizen](https://github.com/commitizen-tools/commitizen) configured in [`.cz.toml`](../.cz.toml) with `version_provider = "npm"` (keeping `package.json` as the single source of truth) and `bump_message = "chore(release): bump $current_version -> $new_version"`.

Releases are **manual-only** via [`.github/workflows/release.yml`](../.github/workflows/release.yml) (`workflow_dispatch`):

1. Open **GitHub Actions → Release → Run workflow** on `main`.
2. Leave **`dry_run: true`** (the default) on the first run to verify `pnpm run check`, `pnpm test`, and preview the computed next version without creating commits, tags, or a GitHub Release.
3. Re-run with **`dry_run: false`** on `main` (optionally choosing an explicit `increment` or `prerelease`) to bump `package.json`, update `CHANGELOG.md`, push the `chore(release): ...` commit and `vX.Y.Z` tag, and publish the GitHub Release.

For local dry-run previews using Python Commitizen without colliding with any globally installed Node `cz-cli`:

```bash
uvx --from commitizen cz bump --dry-run --changelog
```

---

## 6. Rollback

If a deployment introduces a regression:

1. Open **Cloudflare Dashboard → Workers & Pages → `jazicorn-dev` → Deployments**.
2. Select the previous known-good version and click **Rollback to this deployment** (takes effect immediately at the edge).
3. Stream live Worker logs while investigating with `npx wrangler tail jazicorn-dev`.

# Cloudflare Deployment & Launch Runbook

This runbook covers the one-time Cloudflare account setup, GitHub Actions deployment, post-deploy verification, and rollback steps for **`jazicorn.dev`**.

Worker runtime configuration lives in [`cloudflare.config.ts`](../cloudflare.config.ts); static cache and security headers live in [`public/_headers`](../public/_headers).

---

## 1. Launch in email-only mode

Keep `contactMode: 'email'` in [`src/config/site.ts`](../src/config/site.ts). The public inbox is `jazicorndev@gmail.com`. The Contact route omits the form and widget, the server rejects submissions, and the Worker configuration omits the Contact bindings. No email forwarding, sending domain or Turnstile credentials are needed for this launch.

1. Confirm the target Cloudflare account, the active `jazicorn.dev` zone and the reviewed commit on `main`. Record the current Worker deployment and DNS target before changing either.
2. In **GitHub → Settings → Secrets and variables → Actions**, add two **repository secrets**:
   - `CLOUDFLARE_ACCOUNT_ID` — the target Cloudflare account ID.
   - `CLOUDFLARE_API_TOKEN` — an account-scoped token with **Workers Scripts: Edit** and **Account Settings: Read**. Domain setup below is manual.
3. Confirm the [Build workflow](../.github/workflows/build.yml) succeeds on the intended commit. It runs on pushes and pull requests to `main` and supports manual runs.

## 2. Deploy and connect the domain

1. Select **GitHub Actions → Deploy → Run workflow → main**. The [deployment job](../.github/workflows/deploy.yml) skips other branches and tags.
2. Check the quality and test steps (`pnpm run check`, `pnpm test`). The [shared build action](../.github/actions/build/action.yml) then runs `pnpm run build` once and validates `.cloudflare/output/v1/` with `cf deploy --prebuilt --dry-run`. It uses a pinned CLI and needs no deployment credentials.
3. Only the final step receives the two Cloudflare secrets. `cf deploy --prebuilt` uploads the validated output from this job. A successful dry run does not verify live credentials, DNS, secrets or mail delivery.
4. For first cutover, open **Cloudflare → Workers & Pages → `portfolio` → Settings → Domains & Routes → Add → Custom Domain**. Attach `jazicorn.dev` and confirm DNS and TLS are active.
5. Harden the canonical hostname so every variant resolves to `https://jazicorn.dev` in a single hop:
   - Enable **SSL/TLS → Edge Certificates → Always Use HTTPS**. Without it, `http://jazicorn.dev` serves the page instead of redirecting.
   - Add a `www` DNS record plus a **Rules → Redirect Rules** entry that sends `https://www.jazicorn.dev/*` to `https://jazicorn.dev/$1` with status `301`, preserving the path and query. `www` does not resolve today, so that host currently fails rather than redirects.
   - Confirm both variants land on the canonical URL: `curl -sI http://jazicorn.dev` and `curl -sI https://www.jazicorn.dev/about`.
6. Complete [post-deploy acceptance](#4-post-deploy-acceptance-checklist) on the custom domain. Record the new deployment ID and commit for rollback.

---

## 3. Restore the Contact form

Complete these steps only when reactivating the form. Keep the current email-only deployment serving traffic during setup.

### Email architecture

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

### Cloudflare Turnstile setup

1. Create a **Managed** Turnstile widget in Cloudflare Dashboard (**Turnstile → Add widget**):
   - **Hostname:** `jazicorn.dev`. Production verification requires this hostname and action `contact`.
2. Set the public site key as the GitHub Actions **variable** `VITE_TURNSTILE_SITE_KEY`. Both workflows supply it at build time. Form builds reject a missing or blank key.
3. In **Workers & Pages → `portfolio` → Settings → Variables and Secrets**, store `TURNSTILE_SECRET` as a **Secret**. Only its binding name belongs in the configuration. Never put its value in a `VITE_` variable or build step.

### Switch modes

Verify forwarding to the inbox first. Change `contactMode: 'email'` to `contactMode: 'form'` in [`src/config/site.ts`](../src/config/site.ts), merge to `main`, then repeat the deployment and acceptance steps. This rebuild restores the form, `hello@jazicorn.dev`, the `EMAIL` binding, sender, destination, hostname allowlist and secret reference together. Changing the switch back to `'email'` also requires a rebuild and redeployment.

---

## 4. Post-Deploy Acceptance Checklist

- [ ] Verify `/`, `/work`, `/work/jazicorn-dev`, `/about`, and `/contact` return `200` directly on desktop and mobile. Non-root trailing-slash variants should redirect to the slashless canonical path.
- [ ] Visit an unmatched path (e.g. `/missing-route`) and confirm HTTP `404`, the custom Gallery Mat page, animated mascot clip and working recovery links.
- [ ] Verify `/robots.txt`, `/sitemap.xml`, favicons, and `og:image` (`/images/og-cover.jpg`).
- [ ] Confirm `http://jazicorn.dev/` and `https://www.jazicorn.dev/` both return `301` to `https://jazicorn.dev/`.
- [ ] Complete the [search visibility checklist](./SEO.md#3-off-repo-checklist) once the deployment is live: Search Console verification and sitemap submission.
- [ ] Confirm response headers from `public/_headers` (`X-Content-Type-Options`, `X-Frame-Options`, `Cache-Control` on `/assets/*`, `/images/*`, `/videos/*`).
- [ ] Verify sitemap entries match canonical links, video range requests return `206`, and public assets exclude source maps and private files.
- [ ] **Email only:** Check the email link, copy buttons and enabled `C` shortcut use `jazicorndev@gmail.com`. Confirm `/contact` has no form and makes no Turnstile requests.
- [ ] **Form only:** Submit a real inquiry through `/contact`, verify Turnstile passes, confirm `no-reply@jazicorn.dev` delivers to `jazicorndev@gmail.com` with `Reply-To` set to the sender, and confirm `hello@jazicorn.dev` forwards to that inbox.
- [ ] Inspect Worker logs and sampled traces for failures. Confirm URLs omit query strings and Contact diagnostics contain no message content, tokens or raw provider errors.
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

1. Open **Cloudflare Dashboard → Workers & Pages → `portfolio` → Deployments**.
2. Select the recorded known-good version and click **Rollback to this deployment**. Check its Contact mode and required bindings. For first cutover without a previous Worker version, restore the recorded domain routing and DNS target instead.
3. Repeat the acceptance checks for the restored version. Review Worker logs and sampled traces in the dashboard. A Worker rollback does not revert separate DNS, forwarding or Turnstile changes.

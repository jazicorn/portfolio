# Search Visibility & Entity Notes

How **`jazicorn.dev`** is presented to search engines, what the build already guarantees, and the work that still has to happen outside this repository. Audited against the live deployment on 2026-12-22.

Search behaviour is defined in code and configuration rather than a metadata plugin: [`src/config/site.ts`](../src/config/site.ts) holds the site identity, [`src/lib/seo.ts`](../src/lib/seo.ts) builds per-route document metadata, and [`src/lib/structuredData.ts`](../src/lib/structuredData.ts) builds the JSON-LD graphs.

---

## 1. The entity model

The site has to teach search engines that one handle, one person, and one domain refer to the same thing. That cannot be assumed: the handle also appears on a dormant property, and the near-neighbour token "jazzicon" belongs to Ethereum identicon libraries.

| Element    | Value                        | Asserted in                                                                                                                    |
| :--------- | :--------------------------- | :----------------------------------------------------------------------------------------------------------------------------- |
| Handle     | `Jazicorn`                   | `SITE_META.alias`; leads the home title; `alternateName` on `WebSite` and `Person`; home `<h1>`; one sentence in `PROFILE_BIO` |
| Author     | `Jasmine Anderson`           | `SITE_META.author`; `Person.name`; page titles and breadcrumbs                                                                 |
| Domain     | `jazicorn.dev`               | `SITE_META.origin`; canonical URLs; `WebSite.name`; `og:site_name`                                                             |
| Person URL | `https://jazicorn.dev/`      | `Person.url`; `WebSite.author`                                                                                                 |
| Profile    | `https://jazicorn.dev/about` | `ProfilePage` graph attached to the Info route                                                                                 |

The Info route is the disambiguation page. It is the only page that states in prose that Jazicorn is the name Jasmine Anderson publishes under, and it carries the `ProfilePage` node that points at the shared `Person` and `WebSite` nodes.

The handle is deliberately not linked to `7th-heaven.blog`. That property is dormant and stays out of `Person.sameAs` until it is reactivated.

## 2. What the build guarantees

These are enforced by code and covered by tests. Re-verify by hand only when a change touches the listed file.

| Guarantee                                                                   | Source                                                                                                                       |
| :-------------------------------------------------------------------------- | :--------------------------------------------------------------------------------------------------------------------------- |
| Every public route ships prerendered HTML with real text and links          | [`vite.config.ts`](../vite.config.ts), [`src/lib/prerender.ts`](../src/lib/prerender.ts)                                     |
| One `<title>`, one canonical link, and one `og:url` per indexable page      | [`src/lib/seo.ts`](../src/lib/seo.ts), [`src/lib/seo.test.ts`](../src/lib/seo.test.ts)                                       |
| The sitemap contains only the static routes plus published case studies     | [`src/lib/prerender.ts`](../src/lib/prerender.ts), [`vite.config.ts`](../vite.config.ts)                                     |
| `403` and `404` responses carry `noindex` and no canonical link             | [`getRouteErrorHead`](../src/lib/seo.ts)                                                                                     |
| `/robots.txt` allows crawling and advertises the sitemap                    | [`public/robots.txt`](../public/robots.txt)                                                                                  |
| A square 96×96 favicon exists for result display                            | [`public/favicon-96x96.png`](../public/favicon-96x96.png), [`buildSiteIconLinks`](../src/lib/seo.ts)                         |
| `WebSite` and `Person` ship on every page                                   | [`src/lib/structuredData.ts`](../src/lib/structuredData.ts), attached in [`src/routes/__root.tsx`](../src/routes/__root.tsx) |
| Case studies add `Article` and `BreadcrumbList`                             | [`buildCaseStudyStructuredData`](../src/lib/structuredData.ts)                                                               |
| The Info route adds `ProfilePage` linked to the same `Person` and `WebSite` | [`buildProfilePageStructuredData`](../src/lib/structuredData.ts)                                                             |

**Cloudflare robots injection.** The deployed `/robots.txt` begins with a Cloudflare managed block that declares content signals and disallows AI training crawlers. It contains its own `User-agent: *` group. Google merges matching groups, so the site-wide `Allow: /` still applies. [`public/robots.txt`](../public/robots.txt) keeps its own group and the `Sitemap` directive, so the sitemap is still advertised if managed robots is ever disabled. That block is a zone setting and is not controlled by this repository.

## 3. Off-repo checklist

The remaining work is account configuration, not code. Nothing in this section can be completed from the repository.

### Google Search Console

- [ ] Add a **Domain** property for `jazicorn.dev` and verify it with a DNS TXT record in Cloudflare. A domain property covers the `www`, `http`, and `https` variants.
- [ ] Submit `https://jazicorn.dev/sitemap.xml` under **Indexing → Sitemaps** and confirm it reports success with one URL per prerendered page (currently five).
- [ ] Use **URL Inspection** on `https://jazicorn.dev/` and request indexing.
- [ ] Record the `site:jazicorn.dev` result count now, so later movement is measurable.

### Owned profiles

The page currently ranking first for "jazicorn" is the GitHub profile, and it does not link to this site.

- [ ] **GitHub** → profile → **Website** = `https://jazicorn.dev`. Set the display name to `Jazicorn` (or `Jasmine Anderson (Jazicorn)`) and keep "software engineer" and the tooling specialisms in the bio.
- [ ] **LinkedIn** → contact info → **Website** = `https://jazicorn.dev`.
- [ ] Add the handle to any other profile you own that uses it, and link each one back to the site.

Keep the spelling consistent: `Jazicorn` as the handle, `jazicorn.dev` only as a domain. Mixed spellings split the entity.

## 4. Verification

- Run the [Rich Results Test](https://search.google.com/test/rich-results) against `/` (`WebSite`, `Person`) and `/about` (`ProfilePage`). The graphs reference each other by `@id`, so validate them together.
- Confirm the favicon renders in results. Only the 96×96 PNG satisfies Google's square, 48px-multiple requirement.
- Confirm the rendered `<title>` for `/` is `Jazicorn — Jasmine Anderson, Software Engineer` with no domain suffix.
- Expect weeks rather than days. Indexing and site-name association follow recrawl, and inbound links dominate the timeline.

## 5. Known gaps

- `www.jazicorn.dev` does not resolve, and `http://jazicorn.dev` answers `200` instead of redirecting. Both are Cloudflare zone settings; the steps live in the [deployment runbook](./DEPLOYMENT.md#2-deploy-and-connect-the-domain).
- Sitemap `lastmod` is the build date for every URL. TanStack Start falls back to today unless a page supplies `sitemap.lastmod`, and [`src/lib/prerender.ts`](../src/lib/prerender.ts) does not set one. The value is therefore not yet meaningful; fixing it requires a real per-page updated date in the content schema.
- `Person.image` is intentionally omitted. schema.org expects a portrait, and the available artwork is a mascot and a site preview. Reintroduce it when a headshot exists.
- `og:site_name` and `WebSite.name` remain `jazicorn.dev`; the handle is carried by `alternateName`. Changing the displayed site name is a one-field change with `og:site_name` as a side effect.
- Inbound links are limited to GitHub, LinkedIn, and this repository. Links remain the slowest and largest outstanding lever.
- None of this guarantees position one for a brand query. It removes the signal deficit.

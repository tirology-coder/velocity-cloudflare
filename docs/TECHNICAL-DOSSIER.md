# Velocity — technical dossier

**Checked:** 2027-01-01  
**Repository:** tirology-coder/velocity-cloudflare  
**Branch:** work/velocity-demo  
**Upstream:** https://github.com/southwellmedia/velocity  
**Official products/docs:** https://deployvelocity.com/ · https://docs.deployvelocity.com/

## Executive summary

Velocity is a free MIT-licensed Astro 7 starter kit and component system. It is not itself a CMS. This checkout stores blog posts and FAQ data in files, uses static-first page rendering, includes search/SEO tooling and is built around strict agent rules, tests and a versioned upgrade manifest.

The developer also publishes separate products:
1. **Velocity UI** — free MIT components copied into a project.
2. **Velocity UI Pro** — paid premium blocks.
3. **Velocity Premium** — paid complete site templates, with static and CMS-wired versions.
4. **Velocity CMS** — a separate open-source beta CMS.
5. **Velocity Cloud** — hosted CMS/template offering, currently marked coming soon.

Do not conflate any of these products with the code currently installed here.

## Exact state of this checkout

| Item | Observed value |
|---|---|
| Package | `velocity` |
| Version | `2.12.1` |
| Upstream | `southwellmedia/velocity` |
| Astro | `7.5.0` |
| Styling | Tailwind CSS v4 |
| TypeScript | strict |
| React | 19 islands |
| Package manager | pnpm `10.28.2` |
| Node | `>=22.23.4`, Node 24 recommended |
| Cloudflare adapter | `@astrojs/cloudflare@15.0.1` |
| Cloudflare config package | `cf@1.4.0` |
| Search | Pagefind generated at build |
| CMS | Not installed |
| Rendering | Static-first; Astro Actions/on-demand routes where enabled |
| Worker | `velocity-cloudflare` |
| Compatibility date | `2027-01-01` |
| Demo URL | `https://velocity-cloudflare.tirology.workers.dev` |
| License | MIT, copyright Southwell Media 2026 |

The local `component-registry.json` contains 87 component entries. Current official product pages advertise 70/76 components in different locations. Treat the local registry as the accurate count for this exact checkout; official marketing numbers are inconsistent and may describe different revisions.

## Upstream activity and product evolution

The upstream repository was updated actively in December 2026. The latest inspected commits include version 2.12.1 dated 2026-12-16 and component improvements for phone-sized layouts. This checkout is close to that upstream snapshot, but its Cloudflare-specific deployment configuration and demo-specific edits must be maintained separately.

### What the current upstream line has been adding

The official changelog through v2.11.0 (2026-12-12) documents the progression:
- v2.0 moved to Astro 7, Astro Actions, adapters, strict CSP, Fonts API and i18n core.
- v2.1–2.5 added agent instructions/skills, file-ownership-aware upgrades, the site setup skill and automated agent checks.
- v2.7 added native browser dialogs/popovers, accessible form validation, mobile navigation improvements and opt-in prerendering.
- v2.8 added site hooks so project-specific changes can avoid editing upgrade-owned core files.
- v2.9 moved to Astro 7.5 and refined multi-host builds.
- v2.10 launched Velocity UI as an independent installable component library.
- v2.11 reached 87 components (56 UI, 12 patterns, 15 sections, plus layout/hero/breadcrumbs) and improved touch support.
- v2.12.1 commits in the upstream repository add further phone-size component refinements and long-tooltip wrapping.

This is an actively evolving framework, not a frozen HTML theme. The manifest/upgrade system and test suite are important parts of the product, not optional extras.


Official documentation covers:
- Starter kit, project structure, scripts and agent support.
- Component library and design tokens.
- Routes, navigation, environment variables, i18n and CSP.
- Content collections, blog posts, authors, FAQs and SEO.
- Forms/actions, analytics/consent, Pagefind search.
- Deployment to Node, Vercel, Netlify and Cloudflare.
- CLI scaffolding, component selection and upgrades.
- Premium templates, Premium Kit and update process.
- Velocity CMS beta, install, content types, sections, forms, CRM, users, agent/MCP support and known limits.

Primary references:
- https://github.com/southwellmedia/velocity
- https://docs.deployvelocity.com/
- https://docs.deployvelocity.com/project-structure/
- https://docs.deployvelocity.com/content-management/
- https://docs.deployvelocity.com/seo/
- https://docs.deployvelocity.com/api/
- https://docs.deployvelocity.com/deployment/
- https://docs.deployvelocity.com/deployment/cloudflare/
- https://docs.deployvelocity.com/upgrade-guides/
- https://docs.deployvelocity.com/reference/changelog/
- https://docs.deployvelocity.com/premium/templates/
- https://docs.deployvelocity.com/premium/cms-templates/
- https://docs.deployvelocity.com/premium/premium-kit/
- https://docs.deployvelocity.com/cms/content-types/
- https://docs.deployvelocity.com/cms/page-builder/
- https://docs.deployvelocity.com/cms/agents/
- https://docs.deployvelocity.com/cms/limits/

- https://deployvelocity.com/blog/
- https://deployvelocity.com/ui/
- https://deployvelocity.com/premium/
- https://deployvelocity.com/cms/

## Architecture

```text
src/
  actions/                 Astro Actions for contact/newsletter delivery
  assets/                  logos and local assets
  components/
    ui/                    low-level accessible UI components
    patterns/              composed patterns
    blocks/                page sections
    layout/                shared header/footer/theme/analytics
    site/                  project-owned header/footer
    blog/                  blog-specific components
    seo/                   SEO and JSON-LD components
    landing/                demo-only homepage sections
  config/
    site.config.ts         site identity and metadata
    nav.config.ts          route and menu definitions
    collections.ts         project-owned collection extensions
    hooks.ts               project extension points
    consent.config.ts      cookie/consent defaults
  content/
    blog/                  Markdown/MDX posts by locale
    authors/               author JSON
    faqs/                  FAQ JSON
    pages/                 currently empty placeholder collection source
  i18n/                    locale list, UI strings and site copy
  lib/
    blog.ts                central blog URL/content helpers
    schema.ts              JSON-LD helper functions
    forms.ts               validation schemas
    form-delivery.ts       form delivery adapter
  pages/                   route wrappers, search, RSS, OG endpoints
  views/                   page view content
  styles/
    tokens/                design tokens
    themes/                theme presets
integrations/              deploy-target and Pagefind integration
tests/                     Vitest, Playwright and axe checks
variants/                  CLI scaffold variants and generated agent files
velocity-manifest.json    version, protected/safe files and migrations
component-registry.json   component metadata and dependencies
```

### Agent files and skills in the source repository\n\nThe root `AGENTS.md` is for maintainers of the Velocity starter repository. Generated projects receive a separate instruction set from `variants/agents/`:\n\n| Generated skill | Intended task |\n|---|---|\n| `velocity-start-site` | Replace demo/starter content with a complete site from a brief |\n| `velocity-add-page` | Add a page, route wrappers, navigation and translations |\n| `velocity-add-content` | Add blog posts or a new content collection |\n| `velocity-add-component` | Restore, add or customize a UI component |\n| `velocity-add-locale` | Add a language, translations, slugs and hreflang |\n| `velocity-connect-forms` | Connect contact/newsletter delivery to a real provider |\n| `velocity-rebrand` | Change brand color, theme, fonts, logo and site identity |\n\nThe same generated skills are mirrored into `variants/agents/.claude/skills/`. The `variants/README.md` defines how the CLI applies demo/i18n/minimal overlays, prunes optional components and keeps the scaffold manifest consistent. Do not edit the generated copies independently: update the source variant and its mirrored counterpart, then run scaffold checks. The current source repository has no root `.agents/` folder; the generated agent rules live under `variants/agents/`.\n\n### Critical file ownership model

`velocity-manifest.json` defines files that the CLI upgrade may overwrite (`files.safe`) and project-owned protected files (`files.protected`).
- Project-owned pages, views, content, config, translations, hooks, theme, actions and tests should remain in protected paths.
- Velocity-owned core components, layouts, libraries, integrations and UI translations can be replaced during upgrade.
- Modified Velocity-owned files may be backed up to `.velocity-backup/`; do not rely on manual edits to files marked safe.
- Before any upgrade, read the manifest, check exact CLI/version, run a dry check if supported, review backups and diff, then validate.

This ownership mechanism is more sophisticated than a plain starter repository, but it creates a learning requirement for agents.

## Content editing and moderation

### Blog

Blog posts live in `src/content/blog/<locale>/<slug>.mdx`. Schema is in `src/content.config.ts`; the project can add fields in `src/config/collections.ts` using `blogFields`. Example:

```yaml
---
title: "Article title"
description: "Unique concise summary"
publishedAt: 2027-01-01T00:00:00Z
updatedAt: 2027-01-01T00:00:00Z
author: "Team"
tags: ["guide"]
draft: false
featured: false
locale: "en"
---
```

Production excludes posts with `draft: true`; development may include them. URL mapping is centralized in `src/lib/blog.ts`. Don't hardcode blog URLs in components.

### Other collections

- Authors: `src/content/authors/*.json`.
- FAQs: `src/content/faqs/*.json`.
- Pages: `src/content/pages/*.md(x)` schema exists, but this checkout does not currently have a route/view that consumes the collection. Adding a file there alone will not publish a page.
- Site-specific collections and extra blog fields belong in `src/config/collections.ts`, not in Velocity-owned `src/content.config.ts`.

### Ordinary pages

Page wrappers are in `src/pages/`; page content is in `src/views/`. `src/config/nav.config.ts` controls route definitions and visible nav items. A route entry does not create the Astro route: the matching page wrapper must exist.

### Moderation

There is no CMS dashboard in this checkout. GitHub branches/commits/PRs are the review and audit workflow. The built-in draft flag is adequate for a simple editorial flow but does not provide author roles, approval queues, scheduling or visual preview UI.

## SEO and discoverability

Velocity's SEO system is broader than basic metadata:
- Site identity and canonical URL from `src/config/site.config.ts`.
- Page metadata and robots from the SEO component/layout.
- Sitemap generation and `robots.txt`.
- JSON-LD helpers in `src/lib/schema.ts` (WebSite, Organization, LocalBusiness, Product, BlogPosting, BreadcrumbList, FAQ).
- Open Graph images generated by `integrations/og-images.mjs` for prerendered pages.
- RSS generation.
- Locale-aware routes, hreflang and localized sitemap when multiple locales are enabled.
- Pagefind search index generated during production build.

Current locale list is single-language (English). The starter supports i18n, but this demo has not enabled Spanish/French. UI translation support should not be confused with the content of this specific site.

Rules:
- Keep canonical URL aligned with the real public host.
- Don't publish default author/contact/address/phone/social identity.
- No fake ratings, reviews, LocalBusiness address or structured data.
- Search content must be inside `data-pagefind-body`.
- Noindex pages must be excluded from sitemap.
- Validate generated OG images, canonical tags, sitemap, robots, hreflang and JSON-LD after route/config changes.
- SEO toolkit features do not guarantee rankings or Search Console correctness.

### Security policy and response headers

The current §astro.config.mjs§ enables Astro's native CSP with §checkOrigin: true§, a restrictive script policy, scoped inline style attributes and §object-src 'none'§ / §base-uri 'self'§ / §form-action 'self'§. CSP is emitted as a per-page meta policy, with layout script hashes calculated by §integrations/layout-csp.mjs§.

However, the official Cloudflare deployment guide says Cloudflare needs additional security response headers through a §public/_headers§ file or a Cloudflare Transform Rule. No §public/_headers§ file or Transform Rule is present/verified in this repository. Do not assume headers such as HSTS, X-Frame-Options, Referrer-Policy, Permissions-Policy or nosniff are configured merely because CSP exists. Treat Cloudflare response-header configuration as an open production-hardening item; confirm the actual deployed responses before launch.


## CMS: separate product, maturity and hosting

### Current installation state

This checkout has **no CMS installed**. The README explicitly says Velocity does not include a CMS; Velocity CMS is an optional separate project. No Velocity CMS package, integration or `/admin` route is installed. Content files remain the source of truth.

### Existing form-action stubs in this checkout

§src/actions/index.ts§ still contains the upstream §@velocity-stub§ branches for contact and newsletter. With no §CONTACT_FORM_ENDPOINT§ / §NEWSLETTER_ENDPOINT§ and no provider wired in code, submissions are discarded while the action returns success. The developer documents this as intentional starter behavior; §pnpm check:agent§ is meant to flag it. The demo Contact route is disabled, but do not mount §NewsletterForm§ or re-enable a contact form until a real endpoint/provider is configured and an end-to-end message is received.


### Velocity CMS

https://github.com/Velocity-Astro/velocity-cms is open source under MIT and currently beta (0.x). It provides:
- Visual content-type builder, drafts/published versions, trash, duplication, history/restore and scheduled publishing.
- Page builder and visual editing of text, images, buttons, sections, menus, header/footer.
- Media library with WebP conversion.
- Forms, spam checks and a lightweight CRM pipeline.
- User sign-in by email link/passkey and owner/editor/author roles.
- Plugins (some experimental).
- AI agent integration using MCP, content commands and access tokens.

It is not a turnkey SaaS subscription in self-hosted mode. You host and operate the site, database, storage and email.

### What changes when CMS is installed

This is not a drop-in admin panel for the current static file site. The CMS needs an Astro server adapter and server-side database access. CMS-backed routes must run on demand (the docs show §export const prerender = false§), read entries through CMS helpers and render from CMS-defined content types/blocks. Publishing updates the live cached page without a full static rebuild; a fully static build is a separate mode with different freshness behavior.

Therefore conversion requires:
1. install CMS packages and adapter;
2. create D1/SQLite/libSQL and media storage;
3. define CMS content types and block models;
4. create Astro components for each editable block;
5. connect page routes and content helpers;
6. migrate/import existing Markdown content;
7. configure auth, email, secrets, cache invalidation, backups and monitoring;
8. test draft → preview → publish → rollback and permissions.

This is a material architecture change. It is not justified just to make a few articles easier to edit.

### Data ownership and backup obligations

The CMS documentation identifies the database and uploaded media as site-owned data, not Git-tracked source:
- Local/disk deployment: §cms/data.db§ and §cms/media/§ must be backed up together.
- Cloudflare: D1 holds content and R2 holds media; backups/exports must cover both.
- §.env§ / §.env.cloudflare§ contain secrets and must never be committed. Keep a secure off-repository copy of deployment secrets.
- The email provider must be configured before sign-in links and form notices can reach users. Until then, the documentation says these may only be written to server logs.

A working backup/restore test is a go-live requirement, not an optional maintenance task.



### CMS agent access model

The CMS agent guide describes two separate agent jobs:
- Code changes (content types, sections, forms, plugins) follow generated rules/skills and are checked with `npx velocity-cms check`.
- Content changes (entries/pages) use the site's MCP server at `/api/cms/mcp` or a scoped access token.

Security controls documented by the maintainer:
- Only an owner connects a custom MCP app through OAuth 2.1.
- The connected app can act as editor or author; it is never an owner.
- Publishing is off by default, so an agent's work remains draft until a person publishes.
- Access to contacts, deals and form submissions is a separate permission and off by default.
- Tokens can be editor/author, draft-only unless granted publish, optionally personal-data scoped, and expire after 1–365 days. The stored token is hashed; tokens can be revoked.
- The CMS installs nine agent skills and a site check command. Skills explain tasks but do not grant permissions; server-side tools enforce access.

This is a meaningful control model, but it does not remove the need for an independent security review or backups. For any future test, use a draft-only agent identity and keep personal-data permissions disabled unless the task specifically requires them.


### Cloudflare support — important risk

The CMS documentation explicitly marks Cloudflare Workers deployment **experimental**. It has run on a Worker with D1, R2 and Images bindings, but email, passkeys and outbound plugins have not been tested there. The CMS has not had an external security review. Versions are 0.x and its plugin API/content schema may change. The maintainer's SECURITY.md also records a webhook SSRF edge case: host lookup is checked before the request but DNS can change between those operations; outbound network restrictions are advised where the CMS runs beside trusted internal services. Sign-in-link and form-post rate limits are in-memory and per running server instance, not a shared global limit. It supports SQLite, libSQL and D1, not Postgres/MySQL. The editor interface is English-only. No WordPress importer exists. Forms do not support file uploads. Some CRM/plugin functions are incomplete.

Further operational limits documented by the developer:
- No side-by-side comparison of content versions; history can restore an earlier version as a new save.
- Scheduled publishing is on half-hour increments; scheduled unpublishing is not supported.
- Forms cannot accept file uploads and do not send a confirmation email to the visitor.
- One CRM pipeline per site; no reminder emails and no email sent from a contact record.
- Mailchimp, Slack and HubSpot plugins have passed their tests but have not been tested against the real services.
- No WordPress/other CMS importer; contacts import by CSV and entries by JSON/Markdown.
- No public plugin marketplace.
- With multiple application servers, the in-memory cache may clear only on the server that performed the publish; use a shared cache for multi-server hosting.


**Recommendation:** do not install Velocity CMS on a production Cloudflare site yet without a separate disposable test deployment, backup/restore test, authentication test, media upload test and end-to-end publish test. Keep this static demo independent until explicitly approved.

### CMS operational requirements and potential costs

Cloudflare CMS deployment creates/uses:
- Worker (compute and request usage);
- D1 database;
- R2 bucket for media;
- Images binding/service if used;
- Worker secrets, including `VELOCITY_CMS_SECRET`;
- email provider (docs describe Resend) for sign-in links/invitations;
- optional Cloudflare Turnstile or Google reCAPTCHA;
- backup/retention plan for database and media.

CMS software itself is MIT/free. Cloudflare usage, email provider, domain and any hosted database/storage may incur charges according to current provider pricing. Do not promise zero cost or create paid resources without checking current quotas/prices.

### Indicative Cloudflare and email costs checked 2027-01-01

These are provider list prices/allowances, not a quote for a real site's traffic. The free allowances are account-wide and subject to provider terms.

| Service | Free allowance | Paid/overage reference |
|---|---|---|
| Workers | $0 plan; 100,000 requests/day across Worker scripts, with runtime limits | Workers Paid starts at $5/month/account; additional usage is metered |
| D1 | Free plan: 5 million rows read/day, 100,000 rows written/day, 5 GB total storage, 10 databases | Paid plan includes 25 billion rows read/month and 50 million written/month; then $0.001/million rows read, $1/million rows written, $0.75/GB-month above included storage; extra DB $0.10/month |
| R2 Standard | 10 GB-month storage, 1 million Class A ops, 10 million Class B ops/month; egress free | New subscriptions from 2027-01-01: $0.0185/GB-month; Class A $4.50/million; Class B $0.36/million; egress free |
| Resend email (optional) | 3,000 emails/month, 100/day | Pro $20/month for 50,000 emails; additional emails $0.90/1,000 |

A small site may fit inside free allowances, but CMS write volume, image uploads, backup/retention, email volume and Workers CPU can change the total. Workers Paid is a minimum $5/month account plan; D1 is billed separately according to its own usage/allowances. R2 Standard pricing changes on 2027-01-01: new subscriptions use $0.0185/GB-month immediately; older subscriptions keep $0.015 until 2027-03-15. Recheck live pricing before activation.

Sources:
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/r2/pricing/
- https://developers.cloudflare.com/changelog/post/2026-12-08-r2-pricing-update/
- https://resend.com/pricing/


Official CMS docs:
- https://docs.deployvelocity.com/cms/
- https://docs.deployvelocity.com/cms/install/
- https://docs.deployvelocity.com/cms/limits/
- https://docs.deployvelocity.com/cms/agents/
- https://docs.deployvelocity.com/cms/content-types/
- https://developers.cloudflare.com/workers/platform/pricing/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/r2/pricing/

## Paid themes, templates and UI products

Prices below are the official public page's stated standard prices **after the year-end promotion ended 2026-12-31**, checked 2027-01-01. The page is internally inconsistent: its hero banner/checkout button still show the old $149 bundle, while its post-promotion text says $199. Treat these as published prices, not a confirmed final checkout quote. Verify Polar checkout and license before purchase.

| Product | Published standard price | What is included |
|---|---:|---|
| Velocity Starter Kit | Free | MIT starter and free component library |
| Velocity UI | Free | 76 components advertised on UI product page; MIT, copied into project as source |
| Velocity UI Pro | $79 one-time | 49 Pro blocks + 8 shader backdrops; future Pro blocks included; private repo; unlimited sites/client work |
| One Premium template | $79 one-time | One complete site, static and CMS variant, Premium Kit, commercial license, unlimited client sites |
| Lifetime Premium | $199 one-time | All current/future templates, CMS variants as released, Premium Kit, Velocity UI Pro, commercial license |
| Velocity CMS | Free | MIT self-hosted beta; infrastructure costs remain with site owner |
| Velocity Cloud | Coming soon | Hosted CMS + template; agency page currently mentions $19/site/month, but service is not open |

The Premium page currently lists 11 templates: Construction, Auto Detail, Restaurant, Travel, Agency, SaaS, Real Estate, E-commerce Store, Medical Practice, Law Firm and Wedding Planner. Dentist and Developer Blog are future templates and said to be included in lifetime access when shipped.

### Purchase and delivery terms

- Payment/checkout is handled by Polar.
- A free GitHub account is required.
- After purchase, buyer's GitHub account is invited to a private repository; clone the template source from there.
- One-template access is a private repository for that template; lifetime access is the private templates repository.
- Velocity UI Pro uses a license key for the CLI and a private Pro repository.
- License allows unlimited commercial client sites and transfer of the finished site/source to the client.
- It does **not** allow republishing/reselling the template itself as a theme/starter/boilerplate, creating a site builder/marketplace, or making the purchased template source public. Access is for buyer/company and employees; do not share outside the company.
- Sales are stated as final/non-refundable because source access is immediate, except where law requires otherwise.
- Lifetime access covers current templates and those added later for as long as Velocity Premium is offered; if the Premium product is discontinued, rights to templates already downloaded continue under the license.
- Templates ship without photographs. Names, people, reviews, credentials, prices, addresses and phone numbers in sample content are fictional and must be replaced before launch.
- The license disclaims warranties and limits liability to the amount paid for Premium.
- The license selects Texas law and courts in Dallas County, subject to mandatory local law.
- The client receives rights to operate and modify the finished site, not to reuse the template for another project.

- Template demo photos are not included where the developer cannot license them for resale; use client-owned/licensed images.
- Premium templates are website designs, not legal/compliance guarantees for regulated sectors.

Sources:
- https://deployvelocity.com/premium/
- https://deployvelocity.com/premium/for-agencies/
- https://docs.deployvelocity.com/premium/access/
- https://docs.deployvelocity.com/premium/updates/
- https://deployvelocity.com/ui/
- https://deployvelocity.com/cloud/

## Updating and maintenance

There are distinct update mechanisms:
- Free Velocity starter: use official CLI upgrade flow; `velocity-manifest.json` determines protected/safe files and migrations.
- Premium template files: update from private templates repository.
- Premium Kit: `pnpm kit:update --check` to preview; `pnpm kit:update` to apply; review `git diff` and run `pnpm validate`.
- Velocity core: `pnpm create velocity-astro@latest upgrade` from site root.
- Never blindly force-update files. Back up, inspect ownership, use check modes, inspect generated `.velocity-backup/` and validate.

This checkout is a free starter, not a Premium template, and has no Premium Kit. Do not run Premium update commands here.

## CI, tests and deployment

The current `.github/workflows/deploy.yml` is validation CI, not a deploy workflow. It runs lint, type-check, unit tests, Node build, agent-ready checks and Playwright/axe. The comments explicitly say deployment is handled by the hosting provider's Git integration; no deploy job is defined.

A separate `.github/workflows/cloudflare-build.yml` validates a Cloudflare-targeted build. A successful build is not proof of deployment. Do not claim the Worker has been updated until a real Cloudflare deployment result and public URL are verified.

Useful commands:

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm build
pnpm test:e2e
pnpm test:scaffold
pnpm check:registry
pnpm check:components
```

## Agent safety and verification

- Work on `work/velocity-demo`; do not change `main` without explicit approval.
- Read `AGENTS.md`, `.agents/velocity.md`, relevant skill and this dossier before structural edits.
- Respect `velocity-manifest.json` file ownership; never hand-edit Velocity-owned files without understanding upgrade impact.
- Project-owned content, views, pages, config, theme, hooks and translations belong in protected paths.
- Do not add CMS or a database without explicit approval and a separate test environment.
- Do not deploy, create Cloudflare resources, change billing, DNS or secrets without explicit approval.
- Do not publish fictitious business details, contacts, addresses, prices, reviews or metrics.
- Do not change component registry/variants/manifest casually; run associated registry/scaffold checks.
- Full verification: `pnpm validate`, `pnpm test:e2e`, and where applicable `pnpm test:scaffold`, `pnpm check:registry`, `pnpm check:components`.
- Inspect final sitemap, robots, canonical, OG image, Pagefind search, JSON-LD, i18n/hreflang and CSP.

## Primary references

- https://github.com/southwellmedia/velocity
- https://docs.deployvelocity.com/
- https://deployvelocity.com/ui/
- https://deployvelocity.com/premium/
- https://docs.deployvelocity.com/premium/access/
- https://docs.deployvelocity.com/premium/updates/
- https://github.com/Velocity-Astro/velocity-cms
- https://docs.deployvelocity.com/cms/
- https://docs.deployvelocity.com/cms/install/
- https://docs.deployvelocity.com/cms/limits/
- https://docs.deployvelocity.com/cms/agents/
- https://docs.astro.build/
- https://tailwindcss.com/docs
- https://developers.cloudflare.com/workers/
- https://developers.cloudflare.com/d1/platform/pricing/
- https://developers.cloudflare.com/r2/pricing/

**Last checked:** 2027-01-01. Product prices, license terms, beta limitations and upstream code evolve. Recheck primary sources before purchases or production deployment.

# Velocity 2.12.1 — practical project map

**Repository:** `tirology-coder/velocity-cloudflare`  
**Branch:** `work/velocity-demo`  
**Demo:** https://velocity-cloudflare.tirology.workers.dev  
**Snapshot:** 2027-01-01  
**Purpose:** operational index for this exact checkout. Complements [AGENTS.md](../AGENTS.md), [AGENT-RUNBOOK.md](./AGENT-RUNBOOK.md) and [TECHNICAL-DOSSIER.md](./TECHNICAL-DOSSIER.md).

> This is the free Velocity starter-kit demo, not Velocity CMS, Velocity Premium or АВТОПОДБОР HU. Preserve the existing architecture, features, integrations and file-ownership model. Read the root agent guide before editing.

## 1. Quick control map

| What you want to change | Main control point | Notes |
|---|---|---|
| Site name, description, canonical base URL, author, social links, verification IDs, default theme, favicon/theme colors | `src/config/site.config.ts` | URL must match the real public host; verification values come from server environment variables. |
| Routes, localized slugs, header/footer navigation and CTA defaults | `src/config/nav.config.ts` | Menu config does not create Astro route files. |
| Homepage content and section composition | `src/views/HomeView.astro` | Current view is demo content. |
| Other page content | `src/views/<View>.astro` | Route wrapper is separate. |
| Route wrapper / URL existence | `src/pages/` and `src/pages/[lang]/` | A route file is required; a nav entry alone does not publish a page. |
| Blog article | `src/content/blog/<locale>/<slug>.mdx` | Current enabled locale is English. |
| Blog schema and built-in content collections | `src/content.config.ts` | Velocity-owned; use project extension points for custom fields/collections. |
| Extra collections / extra blog fields | `src/config/collections.ts` | Project-owned extension point. |
| Authors and FAQs | `src/content/authors/*.json`, `src/content/faqs/*.json` | Follow the collection schemas. |
| Page copy / site translations | `src/i18n/translations/<locale>.ts` | Current project copy is in `en.ts`. |
| Enabled languages, default locale, hreflang/sitemap locale routing | `src/i18n/locales.mjs` | Single source of truth for enabled locales. |
| Built-in UI strings | `src/i18n/ui.ts` | Velocity-owned; do not edit casually. |
| Project-specific layout/head/blog behavior without editing Velocity core | `src/config/hooks.ts` | Project-owned hooks; read `src/lib/hooks.ts` for the contract. |
| Project-owned header/footer | `src/components/site/SiteHeader.astro`, `SiteFooter.astro` | Layouts render these wrappers. |
| Header implementation and variants | `src/components/layout/Header.astro` | Shared Velocity component; inspect manifest before editing. |
| Theme selection | `src/styles/theme.css` | Selects the active theme import. |
| Theme colors, typography, shadows, radii | `src/styles/themes/default.css`, `midnight.css` | Keep the full semantic token contract intact. |
| Lower-level design tokens | `src/styles/tokens/` | Use semantic tokens/classes, not scattered raw color values. |
| Branding SVGs and favicon | `src/assets/branding/`, `public/favicon.svg` | Site config contains alt text and favicon path. |
| SEO tags / canonical / robots / OG / Twitter | `src/components/seo/SEO.astro` | Page-level props and project `pageHead` hook can override values. |
| Schema.org JSON-LD | `src/lib/schema.ts` and `src/components/seo/JsonLd.astro` | Use existing schema helpers; inspect manifest before changing core helper. |
| Generated OG cards | `src/pages/og/[...slug].png.ts` and `src/lib/share-card.ts` | Default SEO image uses generated route-specific card. |
| Robots response | `src/pages/robots.txt.ts` | Emits sitemap-index URL from Astro's configured site. |
| XML sitemap | `@astrojs/sitemap` in `astro.config.mjs` | Locale-aware; noindex route exclusions must remain consistent. |
| Search index | `integrations/pagefind.mjs` and page/layout Pagefind attributes | Check indexing scope after content/layout changes. |
| Contact/newsletter actions | `src/actions/`, `src/lib/forms.ts`, `src/lib/form-delivery.ts` | A successful validation response does not prove message delivery. |
| Deployment target/build | `astro.config.mjs`, `cloudflare.config.ts`, `.github/workflows/` | Current workflows validate/build; do not assume they publish. |

## 2. Page and content model

### Ordinary pages

- Page content belongs in `src/views/`.
- Route wrappers live in `src/pages/` and localized wrappers in `src/pages/[lang]/`.
- Route names/slugs and navigation entries are configured in `src/config/nav.config.ts`.
- Both the route wrapper and the route/navigation configuration may be needed. A nav item by itself does not create a page.
- Current homepage is `src/views/HomeView.astro`; replace demo content there when a site brief is approved.

### Blog

- Content path: `src/content/blog/<locale>/<slug>.mdx`.
- Current locale: `en` only (`src/i18n/locales.mjs`).
- Schema: `src/content.config.ts`.
- Required fields include `title`, `description`, `publishedAt`; locale defaults to the configured default locale.
- Other fields include `updatedAt`, `author`, `image`, `imageAlt`, `tags`, `draft`, `featured`.
- Keep unfinished posts at `draft: true`.
- `src/content/pages/` is a defined collection source but is not currently routed to public pages; adding a file there alone does not publish a route.
- Authors: `src/content/authors/*.json`; FAQs: `src/content/faqs/*.json`.

### Editorial workflow

There is no CMS dashboard installed in this checkout. GitHub branches/commits/pull requests are the review and audit mechanism. Velocity CMS is a separate beta project and is not part of this package. Do not install it, create D1/R2 resources, configure authentication or connect external services without explicit approval and a disposable test plan.

## 3. Visual design controls

1. **Identity and global site metadata:** `src/config/site.config.ts`.
2. **Brand logo files:** `src/assets/branding/`; favicon: `public/favicon.svg`.
3. **Active theme:** `src/styles/theme.css` imports `default.css` currently. `midnight.css` is an existing alternate theme.
4. **Theme tokens:** theme files define semantic color, typography, shadow and radius variables. Preserve the theme contract.
5. **Typography tokens:** `src/styles/tokens/typography.css`; active theme sets font variables.
6. **Page layout and components:** `src/views/`, project-owned site wrappers and existing component blocks.
7. **Navigation and CTA:** `src/config/nav.config.ts`.

The current default theme uses the template's Manrope/Outfit/JetBrains Mono font stack. The Astro config registers local variable font subsets from installed font packages; unlike a single latin-only font declaration, its source code discovers all shipped unicode-range subsets. Verify actual rendered glyphs and downloaded assets before production.

The shared Header has prebuilt layout/position/size/background/color/shape options, mobile navigation, theme toggle and CTA/action slots. Prefer its supported props/configuration over rewriting the component.

## 4. SEO and discoverability controls

| SEO concern | Source control | Required review |
|---|---|---|
| Site identity, global description, canonical site URL | `src/config/site.config.ts` | Configure the final host; remove demo description. |
| Page title and description | Page view/layout props passed to `SEO.astro` | Give every indexable page a unique, useful title and description. |
| Canonical URL | `src/components/seo/SEO.astro` uses `Astro.site` + current pathname | Ensure Astro's site URL is correct for the build target. |
| Robots meta | `SEO.astro` props and `pageHead` hook | Check noindex/nofollow on every route type. |
| Open Graph/Twitter | `SEO.astro` | Custom image or generated fallback; check image URL and response. |
| Generated OG cards | `src/pages/og/[...slug].png.ts`, `src/lib/share-card.ts` | Confirm generated PNG exists for actual route. |
| JSON-LD | `src/lib/schema.ts`, rendered by `JsonLd.astro` | Use helpers and facts visible on the page. |
| Localized routes/hreflang | `src/i18n/locales.mjs`, `src/config/nav.config.ts` | Current configuration enables only English; add locale through the documented i18n workflow. |
| XML sitemap | `@astrojs/sitemap` in `astro.config.mjs` | Search and contact routes are excluded in source because they are noindex. Inspect final sitemap output. |
| Robots.txt | `src/pages/robots.txt.ts` | Emits Allow, disallows `/_actions/`, and points to `sitemap-index.xml`. Verify deployed host and response. |
| Search indexing | Pagefind integration and `data-pagefind-body` | Confirm only intended public content enters the search index. |

Implementation details:
- `SEO.astro` composes the page title as `<title> — <site name>` unless the `pageHead` hook supplies a full title.
- Canonical is built from `Astro.site` and the current pathname.
- If no custom image is supplied, SEO references a generated OG card for that route.
- Robots default to `index, follow`; explicit page props or the site `pageHead` hook can change this.
- Current `locales.mjs` enables English only. Do not claim multilingual publication or hreflang coverage until additional locales are configured and translated.
- The sitemap and robots source implementations are not proof that the generated files or live HTTP responses are correct; inspect build output and the deployed Worker.

## 5. Forms, search and integrations

### Forms

Contact/newsletter actions are defined in `src/actions/`; schemas are in `src/lib/forms.ts`; delivery adapters are in `src/lib/form-delivery.ts`. Contact details are intentionally unset in the demo. A form must have a real configured delivery provider and secrets, and must be tested end-to-end before it is described as operational. Do not expose secrets in public environment variables or client bundles.

### Search

Pagefind is generated during the build by `integrations/pagefind.mjs`. Search indexing depends on the configured Pagefind integration and markup scope. Check the index after changing page layouts or content attributes.

### Hooks and ownership

`src/config/hooks.ts` is a project-owned extension point. Hooks can change document attributes/favicon, page head metadata, translations and blog sourcing without editing Velocity-owned core files. Read the hook types in `src/lib/hooks.ts` before using them.

Before editing shared components, layouts, SEO helpers, integrations or UI translations, inspect `velocity-manifest.json`. Its `files.safe` and `files.protected` ownership model affects what future CLI upgrades may overwrite or preserve.

## 6. Build, validation and deployment

Current toolchain from the repository guide: Node `>=22.23.4`, Node 24 recommended, pnpm 10.28.2.

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm test:e2e
pnpm test:scaffold
pnpm check:registry
pnpm check:components
```

Run only the relevant additional checks when the changed area requires them, but do not claim a check passed unless its output was observed. After build, inspect:

- homepage and all changed routes, including localized wrappers;
- title, description, canonical, robots and hreflang;
- OG/Twitter images and generated OG PNGs;
- JSON-LD;
- sitemap and robots output;
- Pagefind search index scope;
- mobile navigation, theme toggle and responsive layouts;
- form validation and actual message delivery (if configured);
- browser console and broken internal links.

The current Cloudflare workflow builds/validates; it is not a deployment workflow. Build success is not Worker publication. Deploy only after separate explicit approval and then verify the live Worker.

## 7. Known limitations and open checks

- No CMS is installed in this repository.
- Current site identity, homepage and visible navigation are starter/demo content.
- Only English is enabled in the current locale configuration.
- Contact/social details are intentionally unset.
- Contact/newsletter delivery is not operational until a real provider and secrets are configured and delivery is tested.
- The Contact view is intentionally noindex/nofollow placeholder content.
- The Pages collection source does not currently publish routes by itself.
- Generated SEO metadata, sitemap, robots, OG cards and Pagefind output still require post-build inspection; source-level configuration alone does not verify output.
- Cloudflare deployment is separate from build validation. No D1/R2/CMS infrastructure should be created as part of ordinary site editing.

## 8. Safe task procedure

1. Read root `AGENTS.md`, this map and `AGENT-RUNBOOK.md`.
2. Read `velocity-manifest.json` before changing shared/core files.
3. Inspect the exact target file, current Git diff and relevant tests.
4. Prefer project-owned configuration, views, translations, hooks and themes over Velocity-owned core files.
5. Make the smallest reversible change explicitly requested; preserve all unrelated capabilities.
6. Run the relevant validation, build and browser checks; inspect generated output.
7. Report exact files, branch/commit, checks, unresolved issues and deployment status.
8. Do not deploy, alter secrets/DNS/billing/repository settings, install CMS infrastructure or delete resources without separate explicit approval.

# Velocity agent runbook


## Preservation-first rule — mandatory for all AI agents

- Treat this repository as a complete, developer-authored template. Preserve its existing architecture, features, integrations, components, dependencies, configuration and supported capabilities by default.
- Never perform unsolicited cleanup, simplification, deletion, dependency removal, feature disabling, replacement, migration or architectural rewriting.
- A feature being unused or not currently configured does **not** mean it is unnecessary. Do not remove it or disable it on that basis.
- Before changing anything, inspect the existing implementation and the official project documentation/skills to identify the intended configuration or extension point. Prefer the template's built-in mechanisms over custom replacements.
- Make only the smallest change explicitly required by the user's task. Keep changes isolated, reversible and on the authorized working branch.
- Do not change unrelated files or "fix" unrelated issues during a requested content/design/SEO change.
- Never alter production deployment, branches, repository settings, secrets, DNS, billing or external resources without separate explicit approval.
- If the requested outcome appears to require disabling, removing, replacing or substantially restructuring an existing capability, stop and explain the impact; obtain explicit approval before proceeding.
- Report exactly what changed and what was left untouched. Do not claim a check, build, test or deployment succeeded unless its result was actually verified.


Read [PROJECT-MAP.md](./PROJECT-MAP.md) for the practical control map before editing. Read this before editing. For architecture, CMS maturity, paid product terms, licensing and costs, read [TECHNICAL-DOSSIER.md](./TECHNICAL-DOSSIER.md).

## Project identity

This is the **Velocity 2.12.1** Cloudflare demo in `tirology-coder/velocity-cloudflare`, branch `work/velocity-demo`. It is the free starter kit. It is not Velocity CMS, not Velocity Premium and not АВТОПОДБОР HU. Test URL: `https://velocity-cloudflare.tirology.workers.dev`.

## Mandatory preflight

1. Read root `AGENTS.md` and this runbook.
2. Read `velocity-manifest.json` before changing a shared/core file.
3. When changing scaffolded-project instructions or variants, read `variants/agents/.agents/velocity.md` and the matching `variants/agents/.agents/skills/*/SKILL.md`. These files are templates copied into generated projects; they are not installed at the root of this maintainer repository.
4. Determine whether target file is project-owned/protected or Velocity-owned/safe.
5. Inspect current diff and tests before editing.
6. Work only on `work/velocity-demo` unless explicitly authorized otherwise.

## Where changes belong

| Task | File/location |
|---|---|
| Site name, description, URL, contact/social data, theme default | `src/config/site.config.ts` |
| Routes, slugs, header/footer menus | `src/config/nav.config.ts` |
| Page content | `src/views/` |
| Route wrapper | `src/pages/` |
| Blog entry | `src/content/blog/<locale>/<slug>.mdx` |
| Blog URL logic | `src/lib/blog.ts` (inspect; usually don't change) |
| Authors | `src/content/authors/*.json` |
| FAQ entries | `src/content/faqs/*.json` |
| Extra content collection/schema fields | `src/config/collections.ts` |
| Site translations | `src/i18n/translations/<locale>.ts` |
| Enabled locales | `src/i18n/locales.mjs` |
| Project-owned header/footer | `src/components/site/` |
| Theme choice/tokens | `src/styles/theme.css`, `src/styles/themes/` |
| SEO JSON-LD helpers | `src/lib/schema.ts` (Velocity-owned; read manifest first) |
| Form handling | `src/actions/`, `src/lib/forms.ts`, `src/lib/form-delivery.ts` |
| Search | Pagefind integration and `data-pagefind-body` on content layout |
| Deployment target | `astro.config.mjs`, `cloudflare.config.ts`, relevant workflows |

## Content rules

- Blog posts go in `src/content/blog/en/` for the currently enabled locale.
- Required schema fields include title, description and publishedAt; set locale correctly.
- Use `draft: true` until article review is complete.
- `src/content/pages/` is a collection source but is not currently routed; a file there alone is not a published page.
- FAQ JSON entries require question, answer and locale.
- Add an ordinary page through a view plus route wrapper and navigation config only when required.
- Do not create fictitious contacts, social profiles, testimonials, ratings, business data or claims.

## CMS rules

This checkout has **no CMS installed**. Velocity CMS is a separate MIT beta project, not part of this package. Cloudflare Workers deployment is experimental; email, passkeys and outbound plugins are not verified there and the CMS has no external security review. Do not install it or create D1/R2 resources without explicit approval and a disposable test plan. Read the CMS section of the technical dossier first.

## SEO and forms

- Keep `site.config.ts` URL aligned with canonical production host.
- Use `src/lib/schema.ts` helpers for structured data; do not hand-roll JSON-LD.
- Only publish factual structured data visible on the page.
- Keep noindex pages out of sitemap.
- Check Pagefind indexing scope.
- Contact/newsletter actions require a real delivery endpoint and secret configuration. Never claim a form works until end-to-end delivery is verified.
- Do not expose secrets in public environment variables or client bundles.
- Preserve CSP; no inline event handlers or `unsafe-inline` script-src.

## Upgrade safety

`velocity-manifest.json` controls what the CLI overwrites and protects. Before upgrade:
1. Read current and target manifest/version.
2. Back up the repository and inspect working tree.
3. Use check/dry-run mode where available.
4. Review changed and backed-up files.
5. Confirm no protected project data was overwritten.
6. Run validation and browser tests.
Do not use `--force` without explicit approval.

## Validation

Node >=22.23.4, pnpm 10.28.2 in this checkout.

```bash
pnpm install --frozen-lockfile
pnpm validate
pnpm test:e2e
pnpm test:scaffold
pnpm check:registry
pnpm check:components
```

Run scaffold/registry/component checks when touching variants, i18n, component files, registry or manifest. Do not assume build success means deployment success.

## Deployment and destructive actions

- Current `.github/workflows/deploy.yml` validates code; it does not deploy.
- Cloudflare build validation is separate from publishing.
- No Worker deployment, D1/R2 creation, DNS changes, secret changes or billing changes without explicit approval.
- Never delete repos, branches, files, assets or resources without explicit approval.
- Keep work reversible and report exact branch, commit and workflow run.

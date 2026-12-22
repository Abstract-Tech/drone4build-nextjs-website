# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Website of the Drone4Build project (Erasmus+), served at <https://www.drone4build.eu>. Next.js App Router, exported as static files to GitHub Pages.

## Commands

Node version is in `.nvmrc`; the package manager is pnpm (`corepack enable`).

```bash
pnpm install     # also installs the Husky hooks
pnpm dev         # http://localhost:3000
pnpm build       # static export to out/
pnpm check       # format:check, lint, typecheck (pre-push hook and the CI "Lint" job)
pnpm format      # fix formatting
pnpm lint
pnpm typecheck
```

- There are no tests. Verify changes with `pnpm check`, `pnpm build` and a look in the browser.
- `pnpm build` skips type validation (`typescript.ignoreBuildErrors`), so only `pnpm typecheck` catches type errors.
- To check the built site, serve `out/` with any static file server.
- A new dependency with an install script must be listed under `allowBuilds` in `pnpm-workspace.yaml`, or `pnpm install` fails.

## Architecture

### Static export limits

`next.config.mjs` sets `output: "export"` and `trailingSlash: true`. There is no server: no server actions, route handlers, middleware/proxy, `cookies()`/`headers()`, or runtime secrets. This is why the contact page is a `mailto:` link. Images are unoptimized. Asset paths are root-absolute (`/logo.svg`), so the site only works at a domain root.

### Two root layouts

There is deliberately no `app/layout.tsx`.

- `app/[locale]/layout.tsx` is the real root layout: `<html>`, theme provider, `next-intl` provider, header, footer, analytics, `generateStaticParams` over all locales.
- `app/(root)/` only holds redirects: `/` and unprefixed paths go to `/en/...`.

URLs without a locale prefix redirect through one-line pages in `app/(root)/`. A new public page needs an entry in `SITE_PAGES` (`lib/site.ts`, feeds the sitemap) and such a redirect.

`app/global-not-found.tsx` becomes `404.html` (English only); `app/[locale]/not-found.tsx` covers `notFound()` inside a locale.

### i18n

Locales are defined in `i18n/routing.ts`, their labels and flags in `i18n/locales.ts`. `i18n/request.ts` reads the locale through `next/root-params`, so pages do not call `setRequestLocale`; this works only while `[locale]` is the root layout segment.

Use `Link`, `useRouter` and `usePathname` from `@/i18n/navigation` so the locale prefix is kept. (`components/ui/link.tsx` is something else: a button-styled anchor.)

### Content

All page text lives in `messages/<locale>.json`, one top-level key per page or section. A key added or removed must be changed in all six files.

- Short strings use `useTranslations` / `getTranslations`.
- Long structured content (results, legal pages, partners, project) is read as whole objects through `getMessages()` and cast to types kept next to the page (`_components/types.ts`). Nothing validates the JSON against those types, so a shape mismatch shows up only when the page renders.
- `components/LinkedText.tsx` turns substrings of translated text into links.

Page-specific components sit in that route's `_components/`; shared ones in `components/`.

### Styling

Tailwind v4. The only stylesheet loaded is `app/globals.css`, which holds the brand CSS variables (`--brand-blue`, `--brand-orange`, ...) and fonts. `tailwind.config.js`, `app/globals.scss` and `styles/globals.css` are not loaded.

### Analytics

`components/AnalyticsProvider.tsx` shows the cookie banner and starts GA4 (`lib/ga.ts`) only after consent. `NEXT_PUBLIC_GA_ID` is the only environment variable; it is baked in at build time.

## Deployment

- Push to `main` runs `.github/workflows/deploy.yml`; pull requests run `ci.yml` (lint and build). No preview deployments.
- `NEXT_PUBLIC_GA_ID` comes from the GitHub repository variable of the same name.
- The custom domain is set in the repository's Pages settings; `public/CNAME` is only a record (GitHub ignores it for Actions deploys).
- DNS is in AWS Route 53. When hosting, domain or analytics change, update the Abstract wiki pages under `clients/projects/drone4build/` and `engineering/operations/instance-projects-overview`.

## Dependency upgrades

Upgrade majors one package at a time and verify each with `pnpm typecheck`, `pnpm build` and a browser check before committing it (details in `README.md`).

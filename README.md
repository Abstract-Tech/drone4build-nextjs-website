# Drone4Build Website

This is a NextJS project for Drone4Build homepage.

## Development

```bash
use nvm
corepack enable
pnpm install
```

and run the project with:

```bash
pnpm dev
```

## Checks

Husky installs the Git hooks on `pnpm install`: pre-commit runs ESLint and Prettier on staged files, pre-push runs `pnpm check` (format, lint, types). Pull requests run the same check plus a build. `pnpm format` fixes formatting.

## Updating Dependencies

Keeping packages current matters: security patches, bug fixes, and Next.js/React improvements ship in newer versions, and letting dependencies drift too far behind makes future upgrades riskier and harder to do incrementally.

Process:

1. Check what's outdated:

   ```bash
   pnpm outdated
   ```

2. Bump patch/minor versions within existing semver ranges (low risk):

   ```bash
   pnpm update
   ```

3. Bump major versions one package at a time, not in bulk. After each one, verify before moving to the next:

   ```bash
   pnpm add <package>@<version>
   pnpm typecheck
   pnpm build
   ```

   `pnpm build` alone does not catch type errors (Next.js skips type validation during build), so `pnpm typecheck` is required separately.

4. Manually test the app in the browser (`pnpm dev` or a production build) — type checking and build success verify code compiles, not that features still behave correctly.
5. Commit each verified upgrade (or a small verified batch) separately, keeping `pnpm-lock.yaml` in sync with `package.json`, so a regression can be bisected to a single dependency bump.

If a major bump breaks the build, lint, or types, revert just that package and leave it for a later, dedicated upgrade rather than blocking the rest.

## Deployment

Static export (`out/`) hosted on GitHub Pages at <https://www.drone4build.eu>. Pushes to `main` deploy through `.github/workflows/deploy.yml`; pull requests run lint and build only (no preview deployments). The GA4 ID comes from the repository variable `NEXT_PUBLIC_GA_ID`.

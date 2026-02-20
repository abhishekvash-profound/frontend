# CLAUDE.md — Shared Package

> See also: [Root CLAUDE.md](../../CLAUDE.md) for monorepo-level context.

This file provides guidance for the shared package (`packages/shared/`, published as `@profound/shared`).

## No Build Step

This package exports raw `.ts`/`.tsx` source. Vite (web) and Metro (mobile) consume TypeScript directly. There is no compile or bundle step.

## Exports

Defined in `package.json` `exports` map:

- `@profound/shared/api` — API hooks (`./api/index.ts`)
- `@profound/shared/lib/utils` — `cn()` utility (`./lib/utils.ts`)
- `@profound/shared/config` — Config barrel (`./config/index.ts`)
- `@profound/shared/config/*` — Individual config files (`./config/*.ts`)
- `@profound/shared/config/design-tokens.css` — CSS design tokens

When adding new exports, update the `exports` map in `package.json`.

## Dependencies

- **No `dependencies`** — all runtime deps are `peerDependencies` (React, TanStack Query, Zod, clsx, tailwind-merge, cva)
- Each consuming app (`apps/web`, `apps/mobile`) installs these as direct deps
- This prevents duplicate copies of singleton-sensitive packages

## Gotchas

- **Env vars:** Never import env vars directly. Accept them as function parameters so each app can inject its own.
- **New Tailwind classes:** Both apps have `@source "../../packages/shared"` in their CSS entrypoints, so new subdirectories are scanned automatically.
- **CSS design tokens:** `config/design-tokens.css` is the single source of truth for colors/spacing shared across web and mobile.

# AGENTS.md

Agent instructions for this monorepo.

## Scope and precedence

- This file applies to the whole repository.
- Nested `AGENTS.md` files override this file for their subtree (`apps/web`, `apps/mobile`, `packages/shared`).
- If instructions conflict, follow: user prompt > nearest `AGENTS.md` > parent `AGENTS.md`.

## Repository map

```
frontend/
├─ apps/
│  ├─ web/      # TanStack Start app (profound-web)
│  └─ mobile/   # Expo app (profound-mobile)
├─ packages/
│  └─ shared/   # @profound/shared
└─ workspace config (pnpm, TypeScript, Prettier)
```

## Hard rules

- Use `pnpm` only (no npm/yarn lockfiles).
- Keep root `.npmrc` settings (`node-linker=hoisted`, `shamefully-hoist=true`) unchanged for Metro compatibility.
- Keep React aligned at `~19.1.0` workspace-wide via root `pnpm.overrides`.
- Do not edit generated/build/state directories: `**/node_modules/**`, `apps/web/.output/**`, `apps/web/.tanstack/**`, `apps/mobile/.expo/**`.
- `@profound/shared` has no build step; export raw TypeScript/CSS and update `packages/shared/package.json` `exports` for new public entry points.
- Shared code must not import app runtime env directly; pass env/config through function parameters.

## Setup and development commands (repo root)

- Install deps: `pnpm install`
- Dev web: `pnpm dev:web`
- Dev mobile: `pnpm dev:mobile`
- Build web: `pnpm build:web`
- Lint web: `pnpm --filter profound-web lint`
- Test web: `pnpm --filter profound-web test`
- Format check: `pnpm format`
- Format write: `pnpm check`

## Dependency placement

- Root `package.json`: workspace tooling only (`pnpm add -Dw <pkg>`).
- App packages (`apps/web`, `apps/mobile`): app-specific runtime deps.
- Shared package (`packages/shared`): runtime deps as `peerDependencies`; consumers install concrete versions.

Rule of thumb:
- Used by one app only -> keep in that app.
- Used by both apps from shared code -> peer dep in `@profound/shared` + dep in each app.

## Styling and design-token invariants

- Shared design tokens live in `packages/shared/config/design-tokens.css`.
- Keep `@source "../../../packages/shared"` in both app CSS entrypoints (`apps/web/src/styles.css`, `apps/mobile/src/global.css`).

## Validation checklist

- Root/shared config edits: `pnpm format`
- Web edits: `pnpm --filter profound-web lint` and `pnpm --filter profound-web build`
- Shared edits used by web: `pnpm --filter profound-web build`
- Mobile edits: run `pnpm --filter profound-mobile start` and validate in Expo

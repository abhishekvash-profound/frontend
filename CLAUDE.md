# CLAUDE.md

Agent guidance for the full monorepo.

## Scope and precedence

- This file applies across the repo.
- If a deeper `CLAUDE.md` exists (`apps/web`, `apps/mobile`, `packages/shared`), that local file takes precedence for its subtree.

## Monorepo map

```
frontend/
├─ apps/
│  ├─ web/      # TanStack Start app (profound-web)
│  └─ mobile/   # Expo app (profound-mobile)
├─ packages/
│  └─ shared/   # @profound/shared
└─ root config  # pnpm workspace + TS + Prettier + pnpm overrides
```

## Hard rules

- Use `pnpm` only. Do not introduce npm/yarn lockfiles.
- Keep root `.npmrc` as-is (`node-linker=hoisted`, `shamefully-hoist=true`) for Metro compatibility.
- Keep React aligned to `~19.1.0` across workspaces (enforced via root `pnpm.overrides`).
- Do not edit generated/build artifacts: `apps/web/.output/**`, `apps/web/src/routeTree.gen.ts`, `apps/mobile/.expo/**`, `**/node_modules/**`.
- `@profound/shared` has no build step. Export raw TypeScript and update `packages/shared/package.json` `exports` when adding entry points.
- Shared code must not import runtime env directly; accept env via function parameters.

## Core commands (run from repo root)

- Dev web: `pnpm dev:web`
- Dev mobile: `pnpm dev:mobile`
- Build web: `pnpm build:web`
- Lint web: `pnpm --filter profound-web lint`
- Web tests: `pnpm --filter profound-web test`
- Format check: `pnpm format`
- Format write: `pnpm check`
- Clean all dependencies: `pnpm clean`

## Dependency placement

- Root `package.json`: workspace-wide tooling only (`pnpm add -Dw <pkg>`).
- App packages (`apps/web`, `apps/mobile`): app-specific runtime deps.
- Shared package (`packages/shared`): runtime deps in `peerDependencies`, app consumers install concrete versions.

Rule of thumb:
- Used by one app only: keep it in that app.
- Used by both apps from shared code: peer dep in `@profound/shared` + direct dep in each app.

## Cross-app styling invariants

- Shared tokens live in `packages/shared/config/design-tokens.css`.
- Both app CSS entry files must keep `@source "../../../packages/shared"` (`apps/web/src/styles.css`, `apps/mobile/src/global.css`).

## Verification checklist

- Root/shared config edits: `pnpm format`
- Web edits: `pnpm --filter profound-web lint` and `pnpm --filter profound-web build`
- Shared API/util edits consumed by web: `pnpm --filter profound-web build`
- Mobile edits: run `pnpm --filter profound-mobile start` and validate in Expo (no stable lint/typecheck script yet)

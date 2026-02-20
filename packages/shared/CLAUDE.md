# CLAUDE.md — Shared Package

See root guidance at `../../CLAUDE.md`.

## Scope

Rules here apply to `packages/shared/**` (published as `@profound/shared`).

## Hard rules

- No build step. Export raw `.ts`/`.tsx` and `.css`; web/mobile bundlers compile it.
- Do not add runtime `dependencies` here unless there is a strong, reviewed reason.
- Runtime libraries used by shared code must be declared in `peerDependencies`.
- When adding/changing public modules, update `package.json` `exports` immediately.
- Shared modules must be platform-agnostic by default.
- Use `.web.tsx` and `.native.tsx` only when behavior must diverge by platform.
- Never read app env directly in shared code; accept values through parameters.

## Current public exports

- `@profound/shared/api` -> `./api/index.ts`
- `@profound/shared/lib/utils` -> `./lib/utils.ts`
- `@profound/shared/config` -> `./config/index.ts`
- `@profound/shared/config/*` -> `./config/*.ts`
- `@profound/shared/config/design-tokens.css`

## Design tokens

- Shared design tokens live in `config/design-tokens.css`.
- Both apps import this file and scan `packages/shared` via `@source "../../../packages/shared"`.
- Keep token names stable unless you update both app style layers.

## Change checklist

- Update `exports` map if new files should be importable.
- Ensure both apps have required peer dependencies installed.
- Validate web integration after shared changes: `pnpm --filter profound-web build`.

# AGENTS.md - Shared Package

Scoped instructions for `packages/shared/**` (`@profound/shared`).

## Scope and precedence

- This file overrides root `AGENTS.md` for `packages/shared/**`.
- If instructions conflict, follow: user prompt > this file > root `AGENTS.md`.

## Hard rules

- No build step: export raw `.ts`/`.tsx` and `.css` only.
- Do not add runtime `dependencies` unless explicitly approved.
- Runtime libraries used by shared code must be in `peerDependencies`.
- Update `package.json` `exports` whenever adding/changing public entry points.
- Prefer platform-agnostic modules; use `.web.tsx` and `.native.tsx` only when behavior must differ.
- Never read app env directly; accept env/config values via function parameters.

## Public exports (current)

- `@profound/shared/api` -> `./api/index.ts`
- `@profound/shared/lib/utils` -> `./lib/utils.ts`
- `@profound/shared/config` -> `./config/index.ts`
- `@profound/shared/config/*` -> `./config/*.ts`
- `@profound/shared/config/design-tokens.css`

## Design-token contract

- Shared token source of truth: `config/design-tokens.css`.
- Web and mobile import this file and scan shared package classes via `@source "../../../packages/shared"`.
- Keep token names stable unless both app style layers are updated together.

## Validation before handoff

- For shared code changes consumed by web: `pnpm --filter profound-web build`
- Confirm peer dependency requirements remain satisfied by consumer apps

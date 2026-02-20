# CLAUDE.md

This file provides guidance to Claude Code when working in this monorepo.

## Monorepo Structure

pnpm workspaces monorepo with hoisted `node_modules` (`node-linker=hoisted` in `.npmrc`, required by Metro/React Native).

```
frontend/
├─ apps/
│  ├─ web/          # TanStack Start app (profound-web)
│  └─ mobile/       # Expo app (profound-mobile)
├─ packages/
│  └─ shared/       # @profound/shared — API hooks, UI primitives, design tokens
├─ .npmrc           # node-linker=hoisted (required for React Native)
├─ package.json     # Workspace root with pnpm overrides
├─ pnpm-workspace.yaml
├─ tsconfig.base.json
└─ prettier.config.js
```

## Commands

- **Dev web:** `pnpm dev:web` or `pnpm --filter profound-web dev`
- **Dev mobile:** `pnpm dev:mobile` or `pnpm --filter profound-mobile start`
- **Build web:** `pnpm build:web` or `pnpm --filter profound-web build`
- **Lint web:** `pnpm --filter profound-web lint`
- **Format check:** `pnpm format`
- **Format fix:** `pnpm check`
- **Run web tests:** `pnpm --filter profound-web test`

## Shared Package (`@profound/shared`)

- **No build step** — exports raw `.ts`/`.tsx` source consumed directly by Vite and Metro
- Import paths: `@profound/shared/api`, `@profound/shared/lib/utils`, `@profound/shared/config`
- **peerDependencies** for singleton-sensitive packages (React, React Query, Zod)
- Cross-platform components use `.web.tsx` / `.native.tsx` convention
- Env vars are injected via function params, not imported directly

### Adding New Shared Exports

1. Add files under `packages/shared/`
2. Update `exports` map in `packages/shared/package.json`
3. No build step needed — bundlers consume TypeScript directly

### `@source` Directive

Both `apps/web/src/styles.css` and `apps/mobile/src/global.css` include `@source "../../packages/shared"` to tell Tailwind v4 to scan shared package files for class usage. This points to the package root, so new subdirectories are covered automatically.

## React Version Alignment

Expo SDK 54 pins React at `~19.1.0`. The root `package.json` has `pnpm.overrides` forcing `react` and `react-dom` to `~19.1.0` across the workspace. This prevents duplicate React copies which cause hooks/context errors.

## Cross-Platform Components

- `.web.tsx` files for web (uses HTML elements + Tailwind classes)
- `.native.tsx` files for React Native (uses RN components + Uniwind classes)
- Vite resolves `.web.tsx` via `resolve.extensions` in `vite.config.ts`
- Metro resolves `.native.tsx` natively

## Dependency Management

- **Root `package.json`**: Shared dev tooling only (prettier, typescript) and pnpm overrides. Install with `pnpm add -Dw <pkg>`.
- **App `package.json`** (`apps/web/`, `apps/mobile/`): App-specific deps. Install with `pnpm --filter <app-name> add <pkg>`.
- **Shared `package.json`** (`packages/shared/`): Only devDependencies for types. Runtime deps go in `peerDependencies`. Install with `pnpm --filter @profound/shared add -D <pkg>`.
- **Decision**: If only one app uses it → app-level. If both apps use it and shared imports it → peerDep in shared + dep in each app. If dev tooling used everywhere → root.

## UI Component System

- **Web:** shadcn/ui — `pnpm dlx shadcn@latest add <component>` from `apps/web/`
- **Mobile:** React Native Reusables — `pnpm dlx @react-native-reusables/cli@latest add <component>` from `apps/mobile/`
- **Shared:** Design tokens in `packages/shared/config/design-tokens.css`, `cn()` in `packages/shared/lib/utils.ts`
- Both CLIs read `components.json` in their app root. Do NOT pass flags like `--yes` — they get treated as component names.

## Code Conventions

- **Prettier**: Shared config at root, web has local override adding `tailwindStylesheet`
- **ESLint**: Separate per-app configs (web and RN ecosystems differ)
- **TypeScript**: Shared strict base config (`tsconfig.base.json`), apps extend it
- **React Compiler**: Enabled in both apps — do not use manual `useMemo`/`useCallback`
- **`verbatimModuleSyntax`**: Use `import type` for type-only imports

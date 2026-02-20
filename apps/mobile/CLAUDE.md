# CLAUDE.md — Mobile App

> See also: [Root CLAUDE.md](../../CLAUDE.md) for monorepo-level context.

This file provides guidance for the mobile app (`apps/mobile/`).

## Commands

- **Start dev server:** `pnpm start`
- **iOS simulator:** `pnpm ios`
- **Android emulator:** `pnpm android`
- **Web:** `pnpm web`

## Architecture

**Expo SDK 54** app with React Native 0.81.5, React 19, and Expo Router v6.

### Key Files

- `app.json` — Expo config (scheme: `profound`)
- `metro.config.js` — Metro bundler config with Uniwind integration
- `babel.config.js` — Babel config with React Compiler plugin
- `src/app/` — File-based routing (Expo Router v6)
- `src/global.css` — Tailwind v4 entrypoint + Uniwind + shared design tokens + `@source` for shared package

### Key Libraries

- **Routing:** Expo Router v6 (file-based routing in `src/app/`)
- **Styling:** Uniwind (Tailwind v4 for React Native)
- **State management:** Zustand

### Styling

Uniwind provides Tailwind v4 class support on React Native via the `className` prop. Metro config applies `withUniwindConfig`. The `src/global.css` file imports both `tailwindcss` and `uniwind`.

**Important:** The `@source "../../packages/shared"` directive in `global.css` is required for Uniwind to scan shared package files for Tailwind class usage.

## Code Conventions

- **React Compiler** is enabled via Babel — do not use manual `useMemo`/`useCallback`
- **Strict TypeScript** via `tsconfig.base.json` (extends both Expo base and monorepo base)
- **Cross-platform components** use `.native.tsx` extension (Metro resolves this natively)

## Gotchas

- **Monorepo detection:** Expo SDK 54 auto-detects the workspace root for Metro, no extra config needed
- **`node-linker=hoisted`** in root `.npmrc` is required for Metro/React Native compatibility
- **React version:** Must stay at `~19.1.0` for RN 0.81.5 compatibility (enforced by root pnpm overrides)

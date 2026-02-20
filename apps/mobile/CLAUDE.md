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
- `components.json` — RNR CLI config (Uniwind template)
- `src/components/ui/` — RNR components (added via CLI, do not manually create)
- `src/lib/utils.ts` — re-exports `cn` from `@profound/shared/lib/utils`
- `src/lib/theme.ts` — NAV_THEME mapping for React Navigation ThemeProvider
- `src/global.css` — Tailwind v4 + Uniwind entrypoint, shared design tokens, `@variant light/dark` theme

### Key Libraries

- **UI components:** React Native Reusables. Add: `pnpm dlx @react-native-reusables/cli@latest add <component>`
- **Routing:** Expo Router v6 (file-based routing in `src/app/`)
- **Styling:** Uniwind (Tailwind v4 for React Native)
- **State management:** Zustand

### Styling

Uniwind provides Tailwind v4 class support on React Native via the `className` prop. Metro config applies `withUniwindConfig`. The `src/global.css` file imports both `tailwindcss` and `uniwind`.

**Important:** The `@source "../../packages/shared"` directive in `global.css` is required for Uniwind to scan shared package files for Tailwind class usage.

### Dark Mode

Uniwind uses `@layer theme { :root { @variant light/dark { ... } } }` — NOT the `.dark` class used on web. `_layout.tsx` wraps the app in React Navigation's `ThemeProvider` with `useColorScheme()`.

## Code Conventions

- **Path alias:** `@/*` maps to `src/*` — all app code must be inside `src/`
- **React Compiler** is enabled via Babel — do not use manual `useMemo`/`useCallback`
- **Strict TypeScript** via `tsconfig.base.json` (extends both Expo base and monorepo base)
- **Cross-platform components** use `.native.tsx` extension (Metro resolves this natively)

## Gotchas

- **Monorepo detection:** Expo SDK 54 auto-detects the workspace root for Metro, no extra config needed
- **`node-linker=hoisted`** in root `.npmrc` is required for Metro/React Native compatibility
- **React version:** Must stay at `~19.1.0` for RN 0.81.5 compatibility (enforced by root pnpm overrides)
- **Uniwind is build-time:** Compiles CSS to RN StyleSheet at build time. `var()` refs to `:root` custom properties may not resolve — test before assuming.
- **Content scanning:** Uniwind only generates styles for classes in scanned files. New directories with Tailwind classes need `@source` in `global.css`.
- **tw-animate-css, not tailwindcss-animate:** `tailwindcss-animate` is a JS plugin, not CSS-importable.
- **RNR CLI flags:** Do NOT pass `--yes` or `--overwrite` — the CLI treats them as component names.

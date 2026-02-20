# CLAUDE.md — Mobile App

See root guidance at `../../CLAUDE.md`.

## Scope

Rules here apply to `apps/mobile/**`.

## Commands (from `apps/mobile`)

- Build: `pnpm build`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Format write: `pnpm format`
- Format check: `pnpm format:check`
- Start dev server: `pnpm start`
- iOS simulator: `pnpm ios`
- Android emulator: `pnpm android`
- Web target: `pnpm web`

## Hard rules

- Keep routes in `src/app/**` (Expo Router v6 file-based routing).
- Keep app code in `src/**` and use `@/*` alias for imports from `src`.
- Do not edit generated/local state dirs: `.expo/**`, `node_modules/**`.
- Keep `metro.config.js` wired through `withUniwindConfig` using `cssEntryFile: "./src/global.css"`.
- Keep `@source "../../../packages/shared"` in `src/global.css`.
- React Compiler is enabled in `babel.config.js`; avoid manual `useMemo`/`useCallback` unless justified.
- Do not import `tailwindcss-animate`; use `tw-animate-css` CSS import only.

## Architecture anchors

- Expo config: `app.json`
- Metro + Uniwind integration: `metro.config.js`
- Babel compiler plugin: `babel.config.js`
- Router root/layout: `src/app/_layout.tsx`
- Global style and tokens bridge: `src/global.css`
- Theme mapping: `src/lib/theme.ts`

## Styling model

- Uniwind + Tailwind v4 powers `className` styling for RN components.
- Dark/light tokens are defined with `@variant light` and `@variant dark` in `src/global.css`.
- Web-style `.dark` class toggling does not apply here.

## UI components

- Use React Native Reusables CLI from this directory: `pnpm dlx @react-native-reusables/cli@latest add <component>`.
- Do not pass `--yes` or `--overwrite` (the CLI treats them as component names).

## Validation before handoff

- Launch the app (`pnpm start`) and verify routes/screens load in Expo.
- If changes affect platform-specific behavior, verify at least one native target (`pnpm ios` or `pnpm android`).

## Known gotchas

- `node-linker=hoisted` at repo root is required for Metro compatibility.
- Uniwind is compile-time; not all CSS custom-property patterns behave like web.
- Tailwind classes are generated only from scanned files; if new class locations are missed, update `@source` directives.

## Required skills

Use these skills when working in this app:

- `vercel-react-best-practices`
- `vercel-composition-patterns`
- `building-native-ui`
- `native-data-fetching`

If not installed, get them at https://skills.sh

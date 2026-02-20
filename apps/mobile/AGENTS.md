# AGENTS.md - Mobile App

Scoped instructions for `apps/mobile/**`.

## Scope and precedence

- This file overrides root `AGENTS.md` for `apps/mobile/**`.
- If instructions conflict, follow: user prompt > this file > root `AGENTS.md`.

## Commands (run from `apps/mobile`)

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

- Keep routes in `src/app/**` (Expo Router file-based routing).
- Keep app code in `src/**` and use alias `@/*` for `src/*`.
- Do not edit generated/local state paths: `.expo/**`, `node_modules/**`.
- Keep `metro.config.js` using `withUniwindConfig` with `cssEntryFile: "./src/global.css"`.
- Keep `@source "../../../packages/shared"` in `src/global.css`.
- React Compiler is enabled via `babel.config.js`; avoid manual memoization hooks unless justified.
- Use `tw-animate-css` import in CSS; do not import `tailwindcss-animate`.

## Architecture anchors

- Expo config: `app.json`
- Metro config: `metro.config.js`
- Babel config: `babel.config.js`
- Router layout root: `src/app/_layout.tsx`
- Global styling/tokens bridge: `src/global.css`
- Theme mapping: `src/lib/theme.ts`

## UI component workflow

- Add React Native Reusables components from this directory: `pnpm dlx @react-native-reusables/cli@latest add <component>`.
- Do not pass `--yes` or `--overwrite` (interpreted as component names).

## Validation before handoff

- Start app and smoke test flows in Expo: `pnpm start`
- If platform-specific behavior changed, verify one native target: `pnpm ios` or `pnpm android`

## Required skills

Use these skills when working in this app:

- `vercel-react-best-practices`
- `vercel-composition-patterns`
- `building-native-ui`
- `native-data-fetching`

If not installed, get them at https://skills.sh

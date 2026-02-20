# CLAUDE.md

Agent guidance for the Profound web app (TanStack Start).

## Hard rules

- Use `pnpm` only. Do not introduce npm/yarn lockfiles.
- Do not edit generated/build files: `src/routeTree.gen.ts`, `.output/**`, `.tanstack/**`.
- Keep file-based routing under `src/routes/**` with `createFileRoute()`.
- Use `createServerFn()` for server-callable logic instead of ad-hoc RPC patterns.
- Keep `src/env.ts` as the typed env boundary (`VITE_` prefix for client vars).
- React Compiler is enabled; avoid manual `useMemo`/`useCallback` unless proven necessary.

## Commands

- Dev: `pnpm run dev` (port 3000, loads `.env.local`)
- Build: `pnpm run build`
- Start built server: `pnpm run start`
- Preview build: `pnpm run preview`
- Lint: `pnpm run lint`
- Typecheck: `pnpm run typecheck`
- Format write: `pnpm run format`
- Format check: `pnpm run format:check`
- Fix lint + format: `pnpm run check`
- Tests: `pnpm run test`

## Architecture anchors

- Router setup: `src/router.tsx`
- Router root + document shell: `src/routes/__root.tsx`
- Query provider/context: `src/integrations/tanstack-query/root-provider.tsx`
- Tailwind entrypoint: `src/styles.css`
- Design tokens: `src/config/design-tokens.css`
- Env typing: `src/env.ts`
- Vite + Nitro wiring: `vite.config.ts`
- Sentry bootstrap file copied at build: `instrument.server.mjs`
- Widget system: `src/components/widgets/` (see local CLAUDE.md)

## Styling and UI

- Tailwind v4 via `@tailwindcss/vite` (not PostCSS).
- Design tokens live in `src/config/design-tokens.css`, imported by `src/styles.css`.
- Add shadcn/ui components via CLI: `pnpm dlx shadcn@latest add <component>`.
- Local Prettier config must keep `tailwindStylesheet: "./src/styles.css"`.

## Verification checklist

- `pnpm run lint`
- `pnpm run test`
- `pnpm run build`

## Known gotchas

- Root route uses `shellComponent` (not `component`) for TanStack Start SSR document shell.
- Build step must copy `instrument.server.mjs` into `.output/server` (already encoded in `pnpm build`).
- Sentry packages are externalized in Nitro (`rollupConfig.external` for `/^@sentry\//`).

## Required skills

Use these skills when working in this app:

- `vercel-react-best-practices`
- `vercel-composition-patterns`

If not installed, get them at https://skills.sh

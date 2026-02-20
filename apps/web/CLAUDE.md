# CLAUDE.md — Web App

See root guidance at `../../CLAUDE.md`.

## Scope

Rules here apply to `apps/web/**`.

## Commands (from `apps/web`)

- Dev: `pnpm dev` (port 3000, loads `.env.local`)
- Build: `pnpm build`
- Start built server: `pnpm start`
- Preview build: `pnpm preview`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Format write: `pnpm format`
- Format check: `pnpm format:check`
- Fix lint + format: `pnpm check`
- Tests: `pnpm test`

## Hard rules

- Do not edit generated files: `src/routeTree.gen.ts`, `.output/**`, `.tanstack/**`.
- Keep file-based routing under `src/routes/**` with `createFileRoute()`.
- Use `createServerFn()` for server-callable logic instead of ad-hoc RPC patterns.
- Keep `src/env.ts` as the typed env boundary (`VITE_` prefix for client vars).
- React Compiler is enabled; avoid manual `useMemo`/`useCallback` unless proven necessary.
- Keep `vite.config.ts` shared-package settings intact (`.web.*` resolution, matching `optimizeDeps` resolve extensions, React plugin `include` for shared TS/TSX).

## Architecture anchors

- Router setup: `src/router.tsx`
- Router root + document shell: `src/routes/__root.tsx`
- Query provider/context: `src/integrations/tanstack-query/root-provider.tsx`
- Tailwind entrypoint: `src/styles.css`
- Env typing: `src/env.ts`
- Vite + Nitro wiring: `vite.config.ts`
- Sentry bootstrap file copied at build: `instrument.server.mjs`

## Styling and UI

- Tailwind v4 via `@tailwindcss/vite` (not PostCSS).
- Keep `@source "../../../packages/shared"` in `src/styles.css` so shared classes are scanned.
- Add shadcn/ui components via CLI from this directory: `pnpm dlx shadcn@latest add <component>`.
- Local Prettier config must keep `tailwindStylesheet: "./src/styles.css"`.

## Validation before handoff

- `pnpm lint`
- `pnpm test`
- `pnpm build`

## Known gotchas

- Root route uses `shellComponent` (not `component`) for TanStack Start SSR document shell.
- Build step must copy `instrument.server.mjs` into `.output/server` (already encoded in `pnpm build`).
- Sentry packages are externalized in Nitro (`rollupConfig.external` for `/^@sentry\//`).

## Required skills

Use these skills when working in this app:

- `vercel-react-best-practices`
- `vercel-composition-patterns`

If not installed, get them at https://skills.sh

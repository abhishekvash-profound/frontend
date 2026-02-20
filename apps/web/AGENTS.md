# AGENTS.md - Web App

Scoped instructions for `apps/web/**`.

## Scope and precedence

- This file overrides root `AGENTS.md` for `apps/web/**`.
- If instructions conflict, follow: user prompt > this file > root `AGENTS.md`.

## Commands (run from `apps/web`)

- Dev: `pnpm dev` (port 3000, loads `.env.local`)
- Build: `pnpm build`
- Start built output: `pnpm start`
- Preview build: `pnpm preview`
- Lint: `pnpm lint`
- Typecheck: `pnpm typecheck`
- Format write: `pnpm format`
- Format check: `pnpm format:check`
- Test: `pnpm test`
- Fix lint + format: `pnpm check`

## Hard rules

- Do not edit generated/build files: `src/routeTree.gen.ts`, `.output/**`, `.tanstack/**`.
- Keep file-based routes in `src/routes/**` using TanStack route APIs.
- Use `createServerFn()` for server-callable behavior instead of ad-hoc RPC.
- Keep typed env boundary in `src/env.ts` (`VITE_` prefix for client variables).
- React Compiler is enabled; avoid manual `useMemo`/`useCallback` unless profiling proves need.
- Preserve monorepo-shared Vite setup in `vite.config.ts` (`.web.*` resolve extensions, matching `optimizeDeps.esbuildOptions.resolveExtensions`, React plugin `include` covering shared TS/TSX).

## Architecture anchors

- Router setup: `src/router.tsx`
- Root document shell: `src/routes/__root.tsx`
- Query integration: `src/integrations/tanstack-query/root-provider.tsx`
- CSS entrypoint: `src/styles.css`
- Build/runtime wiring: `vite.config.ts`, `instrument.server.mjs`

## Styling and UI rules

- Tailwind v4 is configured via `@tailwindcss/vite` (not PostCSS).
- Keep `@source "../../../packages/shared"` in `src/styles.css`.
- Add shadcn components via CLI from this directory: `pnpm dlx shadcn@latest add <component>`.
- Keep `tailwindStylesheet: "./src/styles.css"` in `prettier.config.js`.

## Validation before handoff

- `pnpm lint`
- `pnpm test`
- `pnpm build`

## Required skills

Use these skills when working in this app:

- `vercel-react-best-practices`
- `vercel-composition-patterns`

If not installed, get them at https://skills.sh

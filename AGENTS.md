# AGENTS.md

Agent instructions for the Profound web app (TanStack Start).

## Commands

- Dev: `pnpm run dev` (port 3000, loads `.env.local`)
- Build: `pnpm run build`
- Start built output: `pnpm run start`
- Preview build: `pnpm run preview`
- Lint: `pnpm run lint`
- Typecheck: `pnpm run typecheck`
- Format write: `pnpm run format`
- Format check: `pnpm run format:check`
- Test: `pnpm run test`
- Fix lint + format: `pnpm run check`

## Hard rules

- Use `pnpm` only. Do not introduce npm/yarn lockfiles.
- Do not edit generated/build files: `src/routeTree.gen.ts`, `.output/**`, `.tanstack/**`.
- Keep file-based routes in `src/routes/**` using TanStack route APIs.
- Use `createServerFn()` for server-callable behavior instead of ad-hoc RPC.
- Keep typed env boundary in `src/env.ts` (`VITE_` prefix for client variables).
- React Compiler is enabled; avoid manual `useMemo`/`useCallback` unless profiling proves need.

## Architecture anchors

- Router setup: `src/router.tsx`
- Root document shell: `src/routes/__root.tsx`
- Query integration: `src/integrations/tanstack-query/root-provider.tsx`
- CSS entrypoint: `src/styles.css`
- Design tokens: `src/config/design-tokens.css`
- Build/runtime wiring: `vite.config.ts`, `instrument.server.mjs`
- Widget system: `src/components/widgets/` (see local AGENTS.md)

## Styling and UI rules

- Tailwind v4 is configured via `@tailwindcss/vite` (not PostCSS).
- Design tokens live in `src/config/design-tokens.css`, imported by `src/styles.css`.
- Add shadcn components via CLI: `pnpm dlx shadcn@latest add <component>`.
- Keep `tailwindStylesheet: "./src/styles.css"` in `prettier.config.js`.

## Validation before handoff

- `pnpm run lint`
- `pnpm run test`
- `pnpm run build`

## Required skills

Use these skills when working in this app:

- `vercel-react-best-practices`
- `vercel-composition-patterns`

If not installed, get them at https://skills.sh

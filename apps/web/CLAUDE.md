# CLAUDE.md — Web App

> See also: [Root CLAUDE.md](../../CLAUDE.md) for monorepo-level context.

This file provides guidance for the web app (`apps/web/`).

## Commands

- **Dev server:** `pnpm dev` (port 3000, loads `.env.local`)
- **Build:** `pnpm build`
- **Start production:** `pnpm start`
- **Preview build:** `pnpm preview`
- **Lint:** `pnpm lint`
- **Format check:** `pnpm format`
- **Fix lint + format:** `pnpm check`
- **Run tests:** `pnpm test`
- **Run single test:** `pnpm vitest run path/to/test.ts`

## Architecture

**TanStack Start** full-stack SSR app built on React 19, TanStack Router, and TanStack Query, with Nitro as the server runtime.

### Key Files

- `vite.config.ts` — Vite plugins + monorepo config (`.web.tsx` resolution, shared package transforms)
- `prettier.config.js` — Local override of root config, adds `tailwindStylesheet`
- `src/router.tsx` — Router setup, threads QueryClient into route context
- `src/env.ts` — Typed env vars (T3 Env + Zod)
- `components.json` — shadcn CLI config (new-york style, neutral base)
- `src/components/ui/` — shadcn components (added via CLI, do not manually create)
- `src/lib/utils.ts` — re-exports `cn` from `@profound/shared/lib/utils`
- `src/styles.css` — Tailwind v4 entrypoint, design tokens, `.dark` variable overrides, `@theme inline` mapping
- `src/routes/__root.tsx` — Root layout, injects router context, dark mode inline script

### Key Libraries

- **UI components:** shadcn/ui (Radix primitives + Tailwind). Add: `pnpm dlx shadcn@latest add <component>`
- **State management:** Zustand
- **Forms:** React Hook Form
- **Animations:** Motion (Framer Motion v12)
- **Dates:** date-fns

### Routing

File-based routing in `src/routes/`. Each file uses `createFileRoute()` and maps directly to a URL path. `src/routeTree.gen.ts` is auto-generated — never edit it manually.

The root route (`src/routes/__root.tsx`) uses `createRootRouteWithContext<MyRouterContext>()` to inject `QueryClient` into all routes. Routes access it via `Route.useRouteContext()`.

### Data Fetching

TanStack Query is the data layer. The `QueryClient` is created in `src/integrations/tanstack-query/root-provider.tsx` and threaded through the router context (see `src/router.tsx`). Router preloads on intent with `defaultPreloadStaleTime: 0`.

### Server Functions

Use `createServerFn()` from `@tanstack/react-start` for RPC-style server calls that run on Nitro but are callable from client components.

### Environment Variables

Typed via T3 Env + Zod in `src/env.ts`. Client-exposed vars must be prefixed with `VITE_`. Runtime source is `import.meta.env`. Local dev vars go in `.env.local`.

**Sentry vars** (`VITE_SENTRY_DSN`, `VITE_SENTRY_ORG`, `VITE_SENTRY_PROJECT`, `SENTRY_AUTH_TOKEN`) are read directly from `import.meta.env` / `process.env` — they bypass T3 Env validation. Sentry gracefully skips init if `VITE_SENTRY_DSN` is missing.

### Error Monitoring

Sentry is integrated client-side (`@sentry/tanstackstart-react`) and server-side (`instrument.server.mjs`, loaded via `--import` flag).

**Gotcha:** Sentry packages are externalized from the Nitro bundle (`rollupConfig: { external: [/^@sentry\//] }` in `vite.config.ts`). If adding other server-only packages that conflict with bundling, follow the same pattern.

### Testing

Vitest with jsdom and `@testing-library/react`. No test files exist yet. Place tests alongside source files or in a `__tests__` directory.

## Code Conventions

- **Path alias:** `@/*` maps to `src/*`
- **React Compiler** is enabled — do not use manual `useMemo`/`useCallback`
- **`verbatimModuleSyntax`** is on — use `import type` for type-only imports
- **Strict TypeScript:** `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`
- **Side-effect imports:** `noUncheckedSideEffectImports` is enabled
- **Prettier:** 4-space indent, double quotes, semicolons, trailing commas, 80 char width, Tailwind class sorting
- **ESLint:** Uses `@tanstack/eslint-config` as the base (see `eslint.config.js`)
- **Tailwind CSS v4** via Vite plugin (not PostCSS)
- **Icons:** Lucide React

### Dark Mode

Class-based via `.dark` on `<html>`. Inline script in `__root.tsx` checks `localStorage.theme` / `prefers-color-scheme`. Web's `styles.css` maps `--*-dark` variables from shared tokens onto base variables inside `.dark {}`.

## Gotchas

- **Tailwind v4 + Prettier:** `prettier-plugin-tailwindcss` requires `tailwindStylesheet: "./src/styles.css"` in local `prettier.config.js`
- **Root route uses `shellComponent`** (not `component`) — this is a TanStack Start SSR pattern for the document shell
- **Build post-step:** `pnpm build` copies `instrument.server.mjs` into `.output/server/` after Vite build
- **Shared package in Vite:** `vite.config.ts` has 3 critical configs for the shared package: `.web.tsx` extension resolution, esbuild extension order for pre-bundling, and React plugin `include` pattern for TSX transformation

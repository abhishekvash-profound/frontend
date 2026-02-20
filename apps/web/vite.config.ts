import { defineConfig } from "vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import viteTsConfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";
import { nitro } from "nitro/vite";

const config = defineConfig({
    resolve: {
        extensions: [
            ".web.tsx",
            ".web.ts",
            ".web.jsx",
            ".web.js",
            ".mjs",
            ".js",
            ".ts",
            ".jsx",
            ".tsx",
            ".json",
        ],
    },
    optimizeDeps: {
        esbuildOptions: {
            resolveExtensions: [
                ".web.tsx",
                ".web.ts",
                ".web.jsx",
                ".web.js",
                ".mjs",
                ".js",
                ".ts",
                ".jsx",
                ".tsx",
                ".json",
            ],
        },
    },
    server: {
        watch: {
            ignored: ["!**/node_modules/@profound/**"],
        },
    },
    plugins: [
        devtools(),
        nitro({ rollupConfig: { external: [/^@sentry\//] } }),
        viteTsConfigPaths({
            projects: ["./tsconfig.json"],
        }),
        tailwindcss(),
        tanstackStart(),
        viteReact({
            include: [/\.tsx?$/, /packages\/shared\/.*\.tsx?$/],
            babel: {
                plugins: ["babel-plugin-react-compiler"],
            },
        }),
    ],
});

export default config;

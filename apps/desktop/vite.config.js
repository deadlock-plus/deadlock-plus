import { defineConfig } from "vite";
import { sveltekit } from "@sveltejs/kit/vite";
import tailwindcss from "@tailwindcss/vite";
import { peers } from "@deadlock-plus/ui/peers";
// Tauri has no Node.js server for SSR, so adapter-static with an index.html fallback runs the site as an SPA.
// See https://svelte.dev/docs/kit/single-page-apps and https://v2.tauri.app/start/frontend/sveltekit/
import adapter from "@sveltejs/adapter-static";
import { vitePreprocess } from "@sveltejs/vite-plugin-svelte";
import process from "node:process";
const host = process.env.TAURI_DEV_HOST;

// Tauri bundles `build`. A demo build (VITE_DEMO in the process environment) must never land there, nor in
// the intermediate output `vite preview` serves, so it gets both directories to itself.
const demo = Boolean(process.env.VITE_DEMO);
// DEMO_ID gives a demo build its own directories, so two can be built in this folder at the same time.
const demoDir = process.env.DEMO_ID ? `demo-${process.env.DEMO_ID}` : "demo";

// Dev servers sharing one dep cache re-optimize each other's dependencies, which holds `tauri dev` back
// at startup. Only `tauri dev` keeps the default directory.
const demoId = process.env.DEMO_ID ? `-${process.env.DEMO_ID}` : "";
const cacheDir = process.env.VITE_DEMO ? `node_modules/.vite-demo${demoId}` : undefined;

// https://vite.dev/config/
export default defineConfig(() => ({
    plugins: [
        tailwindcss(),
        sveltekit({
            preprocess: vitePreprocess(),
            alias: { $lib: "src/lib" },
            outDir: demo ? `.svelte-kit/${demoDir}` : ".svelte-kit",
            adapter: adapter({
                pages: demo ? `build-${demoDir}` : "build",
                assets: demo ? `build-${demoDir}` : "build",
                fallback: "index.html",
            }),
        }),
    ],

    cacheDir,

    resolve: { dedupe: peers },

    test: {
        maxWorkers: "50%",
        include: [
            "src/**/*.{test,spec}.{js,ts}",
            "../../scripts/**/*.test.mjs",
            "../../packages/build-layout/src/**/*.test.ts",
            "../../packages/deadlock-api/src/**/*.test.ts",
            "../../packages/demo/src/**/*.test.ts",
            "../../packages/game-ui/src/**/*.test.ts",
            "../../packages/match/src/**/*.test.ts",
            "../../packages/stats/src/**/*.test.ts",
            "../../packages/ui/src/**/*.test.ts",
        ],
    },

    // Vite options tailored for Tauri development and only applied in `tauri dev` or `tauri build`
    //
    // 1. prevent Vite from obscuring rust errors
    clearScreen: false,
    // 2. tauri expects a fixed port, fail if that port is not available
    server: {
        port: 1420,
        strictPort: true,
        fs: { allow: ["../.."] },
        // Transforms the startup graph while cargo compiles, so the page is not held for the crawl.
        warmup: {
            clientFiles: [
                "./src/hooks.client.ts",
                "./src/routes/+layout.svelte",
                "./src/routes/(app)/+layout.svelte",
                "./src/routes/(app)/+page.svelte",
            ],
        },
        // Under SvelteKit 3 an IPv4-only bind leaves every page request waiting on the SSR module runner.
        host: host || "localhost",
        hmr: host
            ? {
                  protocol: "ws",
                  host,
                  port: 1421,
              }
            : undefined,
        watch: {
            // 3. tell Vite to ignore watching `src-tauri`
            ignored: ["**/src-tauri/**"],
        },
    },
}));

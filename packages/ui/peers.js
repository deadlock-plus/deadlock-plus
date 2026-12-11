/**
 * The packages this one imports but does not ship; the same names as `peerDependencies` in `package.json`.
 * An app passes the list to Vite's `resolve.dedupe`, so the components run against the app's own copies: one
 * Svelte runtime and one bits-ui context per app, whatever versions the other apps in the workspace resolve.
 */
export const peers = [
    "@lucide/svelte",
    "bits-ui",
    "clsx",
    "svelte",
    "tailwind-merge",
    "tailwind-variants",
    "tailwindcss",
    "tw-animate-css",
];

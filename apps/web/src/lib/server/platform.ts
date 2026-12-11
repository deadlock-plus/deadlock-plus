import { building } from "$app/env";
import { env, waitUntil } from "cloudflare:workers";
import type { WorkerEnv } from "./env";

export interface Platform {
    env: WorkerEnv;
    cf?: IncomingRequestCfProperties;
    ctx: { waitUntil(promise: Promise<unknown>): void };
    caches?: CacheStorage & { default: Cache };
}

// adapter-cloudflare no longer hands SvelteKit a `platform`, so the hook builds one from the Worker module.
// Prerendering runs outside a Worker, where touching `env` throws.
export function platformFor(request: Request): Platform | undefined {
    if (building) return undefined;
    return {
        env,
        cf: request.cf as IncomingRequestCfProperties | undefined,
        ctx: { waitUntil },
        caches: caches as Platform["caches"],
    };
}

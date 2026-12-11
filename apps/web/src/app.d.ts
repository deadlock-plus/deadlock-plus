import type { WorkerEnv } from "$lib/server/env";
import type { Platform as CloudflarePlatform } from "$lib/server/platform";

declare global {
    namespace App {
        interface Locals {
            platform?: CloudflarePlatform;
        }
    }

    namespace Cloudflare {
        // eslint-disable-next-line @typescript-eslint/no-empty-object-type
        interface Env extends WorkerEnv {}
    }
}

export {};

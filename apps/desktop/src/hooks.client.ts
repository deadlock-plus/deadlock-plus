import type { ClientInit, HandleClientError } from "@sveltejs/kit/hooks";
import { errorStack } from "$lib/features/errors/report";

export const init: ClientInit = async () => {
    // The branch is a build-time constant, so a normal build drops the demo code and its scenarios.
    if (import.meta.env.VITE_DEMO) (await import("$lib/core/demo-bridge")).startDemo(import.meta.env.VITE_DEMO);
};

// Every error a `<svelte:boundary>` catches passes through here, and the boundary receives what this returns
// instead of the error, so the stack has to travel with it. The boundaries log their own failures: the
// default hook's console.error would log each one a second time.
export const handleError: HandleClientError = ({ kind, error }) => {
    if (kind === "unknown") return { stack: errorStack(error) };
};

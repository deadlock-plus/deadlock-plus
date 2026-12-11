<script lang="ts">
    import { goto } from "$app/navigation";
    import { page } from "$app/state";
    import Frame from "$lib/shell/frame.svelte";
    import Sidebar from "$lib/shell/sidebar.svelte";
    import ErrorPanel from "$lib/features/errors/components/error-panel.svelte";
    import { error } from "$lib/core/log";
    import { errorStack } from "$lib/features/errors/report";

    // Only unexpected errors carry a stack. `handleError` leaves logging to whoever shows the error, and here
    // that is this page.
    $effect(() => {
        const stack = errorStack(page.error);
        if (stack) error(`Page ${page.url.pathname} failed: ${stack}`).catch(() => {});
    });
</script>

<Frame>
    {#snippet sidebar()}
        <Sidebar />
    {/snippet}
    <ErrorPanel
        error={page.error}
        route={page.url.pathname}
        status={page.status}
        onretry={() => goto("/", { invalidateAll: true })}
    />
</Frame>

<script lang="ts">
    import SettingsPage from "$lib/features/settings/components/settings-page.svelte";
    import { sidebarState } from "$lib/shell/sidebar-state.svelte";

    let { data } = $props();
</script>

<SettingsPage category={data.category} collapsed={sidebarState.collapsed} />

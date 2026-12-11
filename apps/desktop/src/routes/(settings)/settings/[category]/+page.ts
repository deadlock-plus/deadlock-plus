import { error } from "@sveltejs/kit";
import { SHOWN_CATEGORIES } from "$lib/features/settings/catalog";
import type { PageLoad } from "./$types";

// A param matcher can't do this check: SvelteKit imports `src/params.ts` into plain Node at build time,
// and the catalog needs Svelte to load.
export const load: PageLoad = ({ params }) => {
    const category = SHOWN_CATEGORIES.find((c) => c.id === params.category);
    if (!category) error(404, "Not found");
    return { category: category.id };
};

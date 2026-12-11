import { isHttpError } from "@sveltejs/kit";
import { describe, expect, it } from "vitest";
import { SHOWN_CATEGORIES } from "$lib/features/settings/catalog";
import { load } from "./+page";

function open(category: string) {
    return load({ params: { category } } as Parameters<typeof load>[0]);
}

describe("settings category load", () => {
    it("opens every category this platform shows", () => {
        for (const { id } of SHOWN_CATEGORIES) expect(open(id)).toEqual({ category: id });
    });

    it("answers 404 for a category this platform does not show", () => {
        let thrown: unknown;
        try {
            open("no-such-category");
        } catch (e) {
            thrown = e;
        }
        expect(isHttpError(thrown, 404)).toBe(true);
    });
});

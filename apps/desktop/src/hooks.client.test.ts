import { afterEach, describe, expect, it, vi } from "vitest";
import { handleError } from "./hooks.client";

type Input = Parameters<typeof handleError>[0];
const caught = (input: Pick<Input, "kind" | "error">) => handleError({ ...input, event: {} } as Input);

describe("handleError", () => {
    afterEach(() => vi.restoreAllMocks());

    it("keeps the stack of an unexpected error for the boundary that shows it", () => {
        const error = new Error("render broke");
        expect(caught({ kind: "unknown", error })).toEqual({ stack: error.stack });
    });

    it("leaves expected errors as they are", () => {
        expect(caught({ kind: "app", error: { message: "Not Found" } })).toBeUndefined();
    });

    it("writes nothing to the console, so a region crash is logged once", () => {
        const consoleError = vi.spyOn(console, "error").mockImplementation(() => {});
        caught({ kind: "unknown", error: new Error("render broke") });
        expect(consoleError).not.toHaveBeenCalled();
    });
});

import { readFileSync } from "node:fs";
import { peers } from "@deadlock-plus/ui/peers";
import { describe, expect, it } from "vitest";

const tsconfig = JSON.parse(readFileSync(new URL("../tsconfig.json", import.meta.url), "utf8"));
const paths: Record<string, string[]> = tsconfig.compilerOptions.paths ?? {};

// TypeScript resolves an import from the real location of the importing file, which for the shared UI package is
// outside this app, so without these entries its components would be type-checked against a second copy of Svelte.
describe("tsconfig paths", () => {
    it("points each shared UI peer, and its subpaths, at this app's node_modules", () => {
        for (const name of peers) {
            expect(paths[name], name).toEqual([`./node_modules/${name}`]);
            expect(paths[`${name}/*`], name).toEqual([`./node_modules/${name}/*`]);
        }
    });

    it("maps the icon subpath that the icon package serves from another folder", () => {
        expect(paths["@lucide/svelte/icons/*"]).toEqual(["./node_modules/@lucide/svelte/dist/icons/*"]);
    });
});

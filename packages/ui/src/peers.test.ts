import { describe, expect, it } from "vitest";
import manifest from "../package.json";
import { peers } from "../peers.js";

describe("peers", () => {
    it("lists exactly the peer dependencies of the package", () => {
        expect([...peers].sort()).toEqual(Object.keys(manifest.peerDependencies).sort());
    });
});

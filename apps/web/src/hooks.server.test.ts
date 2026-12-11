import type { RequestEvent } from "@sveltejs/kit";
import type { ResolveOptions } from "@sveltejs/kit/hooks";
import { describe, expect, it, vi } from "vitest";

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

import { LANG_PLACEHOLDER, handle } from "./hooks.server";
import { PREPAINT_PLACEHOLDER, themePrepaint } from "$lib/content/themes";

const PLATFORM = { env: {}, ctx: { waitUntil: () => {} } };
vi.mock("$lib/server/platform", () => ({ platformFor: () => PLATFORM }));

function eventAt(url: string): RequestEvent {
    return { url: new URL(url), request: new Request(url), route: { id: null }, locals: {} } as unknown as RequestEvent;
}

describe("handle", () => {
    it("fills the theme pre-paint into every page", async () => {
        let options: ResolveOptions | undefined;
        const event = eventAt("https://deadlockplus.app/");

        await handle({
            event,
            resolve: async (_event, opts) => {
                options = opts;
                return new Response("");
            },
        });
        const html = await options?.transformPageChunk?.({ html: `<head>${PREPAINT_PLACEHOLDER}</head>`, done: true });

        expect(html).toBe(`<head>${themePrepaint()}</head>`);
    });

    it.each([
        ["/", "en"],
        ["/de/features", "de"],
        ["/pt-BR", "pt-BR"],
        ["/privacy", "en"],
    ])("names the language of %s on the html tag", async (path, lang) => {
        let options: ResolveOptions | undefined;
        const event = eventAt(`https://deadlockplus.app${path}`);

        await handle({
            event,
            resolve: async (_event, opts) => {
                options = opts;
                return new Response("");
            },
        });
        const html = await options?.transformPageChunk?.({ html: `<html lang="${LANG_PLACEHOLDER}">`, done: true });

        expect(html).toBe(`<html lang="${lang}">`);
    });
});

describe("handle's platform", () => {
    it("hands the Cloudflare platform to routes through locals", async () => {
        const event = eventAt("https://deadlockplus.app/");
        let seen: unknown;

        await handle({
            event,
            resolve: async (resolved) => {
                seen = resolved.locals.platform;
                return new Response("");
            },
        });

        expect(seen).toBe(PLATFORM);
    });
});

describe("app.html", () => {
    it("leaves the html tag's language for the server to fill", () => {
        const html = readFileSync(fileURLToPath(new URL("./app.html", import.meta.url)), "utf8");
        expect(html).toContain(`<html lang="${LANG_PLACEHOLDER}">`);
    });
});

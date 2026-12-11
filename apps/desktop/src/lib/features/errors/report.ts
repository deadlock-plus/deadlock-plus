import { t } from "$lib/core/i18n.svelte";

export interface ReportContext {
    route: string;
    at?: Date;
    status?: number;
}

export function errorSummary(error: unknown): string {
    if (typeof error === "string" && error) return error;
    if (error && typeof error === "object" && "message" in error) {
        const message = (error as { message: unknown }).message;
        if (typeof message === "string" && message) return message;
    }
    return t("error_page.unknown");
}

/** The stack of an Error, or the one `handleError` copied onto the error SvelteKit hands a boundary. */
export function errorStack(error: unknown): string | undefined {
    if (error instanceof Error) return error.stack;
    if (error && typeof error === "object" && "stack" in error && typeof error.stack === "string") return error.stack;
    return undefined;
}

export function errorDetail(error: unknown): string {
    return errorStack(error) ?? errorSummary(error);
}

export function errorReport(error: unknown, { route, at = new Date(), status }: ReportContext): string {
    const stack = errorStack(error);
    const lines = [errorSummary(error), `Route: ${route}`];
    if (status !== undefined) lines.push(`Status: ${status}`);
    lines.push(`Time: ${at.toISOString()}`);
    if (stack) lines.push("", stack);
    return lines.join("\n");
}

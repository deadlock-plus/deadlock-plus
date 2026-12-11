import { errorStack } from "$lib/core/errors";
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

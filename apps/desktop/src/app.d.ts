declare global {
    namespace App {
        interface Error {
            message: string;
            /** Set by `handleError` on unexpected errors. */
            stack?: string;
        }
    }
}

export {};

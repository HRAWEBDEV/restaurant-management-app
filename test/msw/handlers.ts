import { http, HttpResponse } from "msw";

/**
 * Handlers mirror the engine contract (decision 19). Extend per feature;
 * handlers can be generated from /api/v1/doc later.
 */
export const handlers = [http.get("*/health", () => HttpResponse.json({ message: "ok" }))];

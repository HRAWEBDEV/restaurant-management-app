import { z } from "zod";

/**
 * Single source of truth for environment variables (decision 22).
 * `process.env` must never be read anywhere else in the app.
 */

const envSchema = z.object({
  /** Engine base URL, e.g. http://localhost:8080/api (routes mounted at /api/v1). */
  NEXT_PUBLIC_API_URL: z.url(),
  /** Engine static asset origin; falls back to the API origin + /static. */
  NEXT_PUBLIC_STATIC_URL: z.url().optional(),
});

const parsed = envSchema.safeParse({
  NEXT_PUBLIC_API_URL: process.env.NEXT_PUBLIC_API_URL,
  NEXT_PUBLIC_STATIC_URL: process.env.NEXT_PUBLIC_STATIC_URL,
});

if (!parsed.success) {
  throw new Error(
    `Invalid environment variables — check .env files against .env.example:\n${parsed.error.issues
      .map((issue) => `  ${issue.path.join(".")}: ${issue.message}`)
      .join("\n")}`,
  );
}

const raw = parsed.data;

/** Static asset origin for engine-hosted images (logos, item images). */
export const staticUrl =
  raw.NEXT_PUBLIC_STATIC_URL ?? `${raw.NEXT_PUBLIC_API_URL.replace(/\/api\/?$/, "")}/static`;

/** The full engine API base URL including the /api/v1 mount. */
export const apiBaseUrl = `${raw.NEXT_PUBLIC_API_URL.replace(/\/$/, "")}/v1`;

export const env = { ...raw, staticUrl, apiBaseUrl } as const;

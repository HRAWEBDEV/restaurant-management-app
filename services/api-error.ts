/**
 * Typed engine error (decision 05): the engine's single error shape
 * `{ message, code, description }` (see docs/engine-api-reference.md).
 * The only error type TanStack Query mutations reject with.
 */

export class ApiError extends Error {
  readonly status: number;
  readonly code: string;
  readonly description?: string;

  constructor(status: number, code: string, message: string, description?: string) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.code = code;
    this.description = description;
  }

  static fromPayload(status: number, payload: unknown): ApiError {
    if (
      payload &&
      typeof payload === "object" &&
      "message" in payload &&
      typeof payload.message === "string"
    ) {
      const body = payload as { message: string; code?: unknown; description?: unknown };
      return new ApiError(
        status,
        typeof body.code === "string" ? body.code : "UNKNOWN",
        body.message,
        typeof body.description === "string" ? body.description : undefined,
      );
    }
    return new ApiError(status, "UNKNOWN", "Unexpected response from the engine");
  }
}

import { describe, expect, it } from "vitest";
import { ApiError } from "../api-error";

describe("ApiError.fromPayload", () => {
  it("maps the engine error shape", () => {
    const error = ApiError.fromPayload(409, {
      message: "username taken",
      code: "CONFLICT",
      description: "optional detail",
    });
    expect(error.status).toBe(409);
    expect(error.code).toBe("CONFLICT");
    expect(error.message).toBe("username taken");
    expect(error.description).toBe("optional detail");
  });

  it("falls back to UNKNOWN for unexpected payloads", () => {
    const error = ApiError.fromPayload(500, null);
    expect(error.code).toBe("UNKNOWN");
    expect(error.status).toBe(500);
  });
});

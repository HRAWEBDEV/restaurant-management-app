import type { AxiosInstance } from "axios";
import axios from "axios";
import { ApiError } from "./api-error";

/**
 * The engine's error mapping (decision 05): every non-2xx becomes a typed
 * ApiError carrying the engine's `{ message, code, description }` shape.
 * Shared by the browser client (client.ts) and the server client (server.ts).
 */
export function applyErrorMapping(instance: AxiosInstance): void {
  instance.interceptors.response.use(
    (response) => response,
    (error: unknown) => {
      if (!axios.isAxiosError(error)) return Promise.reject(error);
      if (error.response) {
        return Promise.reject(ApiError.fromPayload(error.response.status, error.response.data));
      }
      // No response: network-level failure — keep it a network-typed ApiError.
      return Promise.reject(new ApiError(0, "NETWORK", error.message));
    },
  );
}

import axios from "axios";
import { env } from "@/env";
import { applyErrorMapping } from "./error-mapping";
import { getActiveTenant, publicRoutes } from "./tenant";

/**
 * The shared axios instance (decision 05). No other module may import axios
 * directly (lint-enforced). Interceptors here:
 * - error mapping: every non-2xx becomes a typed ApiError (engine error shape)
 * - tenant header injection from the tenant bridge (decision 08) — excluded for
 *   public/auth routes.
 */
export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  withCredentials: true,
});

apiClient.interceptors.request.use((config) => {
  const url = config.url ?? "";
  if (publicRoutes.some((route) => url.startsWith(route))) return config;

  const tenant = getActiveTenant();
  if (tenant) {
    config.headers.set("x-organization-id", tenant.organizationId);
    config.headers.set("x-workspace-id", tenant.workspaceId);
  }
  return config;
});

applyErrorMapping(apiClient);

import axios, { type AxiosInstance } from "axios";
import { cookies } from "next/headers";
import { env } from "@/env";
import { applyErrorMapping } from "./error-mapping";
/**
 * Server-side usage of the API layer (decision 05): the same error mapping,
 * but the incoming request's session cookies are forwarded explicitly, since
 * the browser cookie jar does not apply during server rendering.
 *
 * Created per call (cookies are request-scoped); use within one render only.
 */
export async function createServerApiClient(): Promise<AxiosInstance> {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore
    .getAll()
    .map((cookie) => `${cookie.name}=${cookie.value}`)
    .join("; ");

  const instance = axios.create({
    baseURL: env.apiBaseUrl,
    headers: cookieHeader ? { Cookie: cookieHeader } : undefined,
  });

  applyErrorMapping(instance);
  return instance;
}

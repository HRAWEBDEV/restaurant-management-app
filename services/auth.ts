import type { Api } from "./generated/api.gen";
import type {
  V1AuthSignInEmailCreatePayload,
  V1AuthAccountCreatePayload,
} from "./generated/api.gen";
import { apiClient } from "./client";

/**
 * Auth transport (decision 05): the `/auth/*` surface over the shared axios
 * instance. The tenant-header interceptor skips `/auth/` routes
 * (`publicRoutes`, decision 08) and every non-2xx becomes a typed `ApiError`
 * carrying the engine's `{ message, code, description }` shape (decision 05).
 *
 * Response/request shapes come from the sealed generated client — no
 * hand-written API types (decision 03/04). The transport stays `apiClient`
 * (not the generated `Api` class) so error mapping and cookie handling stay
 * in one place.
 */

/** Extracts the success-body type of a generated method's AxiosResponse. */
type EngineResponse<Method extends keyof Api<unknown>["api"]> =
  Awaited<ReturnType<Api<unknown>["api"][Method]>> extends { data: infer Data } ? Data : never;

export type SignInResponse = EngineResponse<"v1AuthSignInEmailCreate">;
export type CreateAccountResponse = EngineResponse<"v1AuthAccountCreate">;
export type OrganizationsListResponse = EngineResponse<"v1OrganizationsList">;
export type WorkspacesListResponse = EngineResponse<"v1WorkspacesList">;
export type OrganizationListItem = OrganizationsListResponse["organizations"][number];
export type WorkspaceListItem = WorkspacesListResponse["workspaces"][number];

/** POST /auth/sign-in/email — sets the session cookies (Better Auth). */
export function signInWithEmail(payload: V1AuthSignInEmailCreatePayload) {
  return apiClient.post<SignInResponse>("/auth/sign-in/email", payload);
}

/**
 * POST /auth/account — one-shot account setup (decision 07): sign-up +
 * organization (caller becomes owner) + default workspace (caller becomes
 * workspace admin), session cookies set.
 */
export function createAccountWithOrganization(payload: V1AuthAccountCreatePayload) {
  return apiClient.post<CreateAccountResponse>("/auth/account", payload);
}

/** GET /organizations — the session user's organizations, newest first. */
export function listMyOrganizations() {
  return apiClient.get<OrganizationsListResponse>("/organizations");
}

/** GET /workspaces — workspaces the session user can reach, newest first. */
export function listReachableWorkspaces() {
  return apiClient.get<WorkspacesListResponse>("/workspaces");
}

/**
 * Tenant plumbing (decision 08) — scaffold stage.
 *
 * The TenantContext (hydrated from `[organizationId]/[workspaceId]` route params)
 * will own these values; this module is the kernel-side bridge the request
 * interceptor reads. UI code must use the TenantContext, not this module.
 */

let activeTenant: { organizationId: string; workspaceId: string } | null = null;

/** Called by the TenantContext on mount/switch. Never called by feature code. */
export function setActiveTenant(
  tenant: { organizationId: string; workspaceId: string } | null,
): void {
  activeTenant = tenant;
}

export function getActiveTenant(): { organizationId: string; workspaceId: string } | null {
  return activeTenant;
}

/**
 * Routes that must never receive tenant headers (public/auth surface,
 * decision 05). Extended as routes land.
 */
export const publicRoutes: string[] = ["/auth/"];

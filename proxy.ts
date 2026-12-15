import { NextRequest, NextResponse } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

/**
 * The single proxy file (decision 01: "Locale routing & proxy").
 *
 * Two layers compose here (decision 07):
 * 1. Auth gate (cheap): tenant routes (`/{locale}/{organizationId}/{workspaceId}/…`)
 *    require a session cookie to be present at all — missing → redirect to
 *    `/sign-in?redirectTo=<original>`. Presence is a UX optimization, not
 *    trust; protected server renders still verify the session authoritatively.
 * 2. Locale detection/redirect/prefixing (next-intl).
 */
const intlMiddleware = createMiddleware(routing);

/** Better Auth's default session cookie (engine `src/auth.ts` sets no prefix). */
const SESSION_COOKIE = "better-auth.session_token";

/** The locale-prefixed sign-in path used by the auth gate. */
function signInPath(locale: string, request: NextRequest): string {
  const redirectTo = encodeURIComponent(`${request.nextUrl.pathname}${request.nextUrl.search}`);
  return `/${locale}/sign-in?redirectTo=${redirectTo}`;
}

export default function proxy(request: NextRequest) {
  const [maybeEmpty, maybeLocale, ...rest] = request.nextUrl.pathname.split("/");

  if (
    maybeEmpty === "" &&
    maybeLocale !== undefined &&
    (routing.locales as readonly string[]).includes(maybeLocale)
  ) {
    // Tenant routes are the `{organizationId}/{workspaceId}` subtree under the
    // locale (decision 15). Two path segments after the locale = a tenant URL.
    const isTenantRoute = rest.length >= 2 && rest[0] !== "" && rest[1] !== "";
    const isPublicAuth = rest[0] === "sign-in" || rest[0] === "sign-up";

    if (isTenantRoute && !isPublicAuth) {
      const hasSession = request.cookies.has(SESSION_COOKIE);
      if (!hasSession) {
        return NextResponse.redirect(new URL(signInPath(maybeLocale, request), request.nextUrl));
      }
    }
  }

  return intlMiddleware(request);
}

export const config = {
  // Match all pathnames except:
  // - /api, /_next, /_vercel
  // - paths containing a dot (e.g. favicon.ico)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};

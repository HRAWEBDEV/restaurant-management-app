import createMiddleware from "next-intl/middleware";
import { routing } from "@/i18n/routing";

/**
 * The single proxy file (decision 01: "Locale routing & proxy").
 *
 * Currently handles locale detection/redirect/prefixing. Auth redirects
 * (cookie-presence check on app routes — decision 07) compose into this file
 * once the (public)/(app) route groups exist.
 */
export default createMiddleware(routing);

export const config = {
  // Match all pathnames except:
  // - /api, /_next, /_vercel
  // - paths containing a dot (e.g. favicon.ico)
  matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};

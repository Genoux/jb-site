import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { auth } from "./lib/auth/server";
import { ADMIN_PATH, ADMIN_ROUTES } from "./lib/site";

const MAINTENANCE_PATH = "/maintenance";
const API_PATH = "/api";

const intlMiddleware = createMiddleware(routing);
// Also completes the GitHub sign-in: it trades the verifier Neon Auth returns with for the session cookie. It
// skips that on its own login page, so the sign-in has to return to a protected page (ADMIN_PATH), not there.
const adminMiddleware = auth.middleware({ loginUrl: ADMIN_ROUTES.signIn });

const isUnder = (pathname: string, root: string) => pathname === root || pathname.startsWith(`${root}/`);

// Redirects stay temporary (307) so browsers and crawlers drop them once maintenance is switched off.
// The admin and the API sit outside the locale routes and stay reachable during maintenance.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isUnder(pathname, ADMIN_PATH)) return adminMiddleware(request);
  if (isUnder(pathname, API_PATH)) return NextResponse.next();

  const isMaintenanceOn = process.env.MAINTENANCE_MODE === "true";
  const isMaintenancePage = request.nextUrl.pathname === MAINTENANCE_PATH;

  if (isMaintenanceOn && !isMaintenancePage) {
    return NextResponse.redirect(new URL(MAINTENANCE_PATH, request.url));
  }
  if (!isMaintenanceOn && isMaintenancePage) {
    return NextResponse.redirect(new URL("/", request.url));
  }
  // The maintenance page sits outside the locale routes, so the intl middleware would 404 it.
  if (isMaintenancePage) return NextResponse.next();

  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};

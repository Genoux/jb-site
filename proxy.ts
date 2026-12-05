import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";
import { auth } from "./lib/auth/server";
import { ADMIN_PATH, ADMIN_ROUTES, MAINTENANCE_PATH, RESUME_PATH } from "./lib/site";

const API_PATH = "/api";

const intlMiddleware = createMiddleware(routing);
// Also completes the GitHub sign-in: it trades the verifier Neon Auth returns with for the session cookie. It
// skips that on its own login page, so the sign-in has to return to a protected page (ADMIN_PATH), not there.
const adminMiddleware = auth.middleware({ loginUrl: ADMIN_ROUTES.signIn });

const isUnder = (pathname: string, root: string) => pathname === root || pathname.startsWith(`${root}/`);

// Maintenance isn't decided here: the locale layout and the maintenance page read the admin's switch, and only
// they can see draft mode, the admin's bypass. The admin and the API stay reachable either way.
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (isUnder(pathname, ADMIN_PATH)) return adminMiddleware(request);
  // These sit outside the locale routes, so the intl middleware would 404 them.
  if (isUnder(pathname, API_PATH) || pathname === MAINTENANCE_PATH || pathname === RESUME_PATH) return NextResponse.next();
  return intlMiddleware(request);
}

export const config = {
  matcher: ["/((?!_next|_vercel|.*\\..*).*)"],
};

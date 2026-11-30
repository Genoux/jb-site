import createMiddleware from "next-intl/middleware";
import { NextRequest, NextResponse } from "next/server";
import { routing } from "./i18n/routing";

const MAINTENANCE_PATH = "/maintenance";

const intlMiddleware = createMiddleware(routing);

// Redirects stay temporary (307) so browsers and crawlers drop them once maintenance is switched off.
export default function proxy(request: NextRequest) {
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

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const canonicalHost = "websetu.live";

/**
 * Hosts that should permanently redirect to the canonical origin.
 * `www` and the legacy `.in` domain must never serve duplicate content.
 */
const redirectHosts = new Set([
  `www.${canonicalHost}`,
  "websetu.in",
  "www.websetu.in",
]);

/**
 * Pages that existed on the old site but no longer have a dedicated page.
 * Send them to the services index instead of a dead 404.
 */
const legacyPathRedirects: Record<string, string> = {
  "/services/crm": "/services/custom-crm",
};

export function proxy(request: NextRequest) {
  const host = request.headers
    .get("host")
    ?.split(":")[0]
    ?.trim()
    .toLowerCase();

  if (!host || !redirectHosts.has(host)) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.protocol = "https:";
  url.hostname = canonicalHost;
  url.port = "";

  const legacyPath =
    legacyPathRedirects[url.pathname] ??
    legacyPathRedirects[`${url.pathname}/`];

  if (legacyPath) {
    url.pathname = legacyPath;
  }

  return NextResponse.redirect(url, 308);
}

export const config = {
  matcher: ["/((?!_next/static|_next/image).*)"],
};

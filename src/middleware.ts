// ---------------------------------------------------------------------------
// MIDDLEWARE — runs before a page loads. It does two jobs:
//
// 1. WHITE-LABEL DOMAINS: when a visitor arrives on a client's own domain
//    (listed in a funnel's `customDomains` in src/config/clients.ts), serve
//    that client's funnel at "/" and its thank-you at "/thanks" — the
//    client's address stays in the address bar the whole time. Any other
//    path on their domain is sent back to their landing page, so nothing
//    else on the platform is reachable from a client's address.
//
// 2. DASHBOARD PASSWORD: /dashboard is protected on the platform domain.
// ---------------------------------------------------------------------------

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import {
  getFunnelByDomain,
  getLandingPath,
  getThankYouPath,
} from "@/config/clients";

export function middleware(req: NextRequest) {
  const host = (req.headers.get("host") ?? "").toLowerCase().split(":")[0];
  const { pathname } = req.nextUrl;

  // ---- 1) White-label client domains ----
  const funnel = getFunnelByDomain(host);
  if (funnel) {
    const url = req.nextUrl.clone();

    // A funnel WITH a vanity slug keeps that path in its public address,
    // e.g. register.client-domain.com/my-page (+ /my-page-thankyou).
    if (funnel.vanitySlug) {
      const landing = getLandingPath(funnel);
      if (pathname === landing || pathname === getThankYouPath(funnel)) {
        return NextResponse.next();
      }
      // Bare "/" (or anything else) goes to their landing page, keeping any
      // UTM tags on the address so tracking still works.
      url.pathname = landing;
      return NextResponse.redirect(url);
    }

    // A funnel WITHOUT a vanity slug is served at the root of their domain,
    // so their address stays completely clean.
    if (pathname === "/") {
      url.pathname = `/f/${funnel.slug}`;
      return NextResponse.rewrite(url); // serve their funnel, keep their URL
    }
    if (pathname === "/thanks" || pathname === "/thank-you") {
      url.pathname = `/f/${funnel.slug}/thanks`;
      return NextResponse.rewrite(url);
    }

    // Anything else on a client's domain goes back to their landing page.
    url.pathname = "/";
    url.search = "";
    return NextResponse.redirect(url);
  }

  // ---- 2) Dashboard password (platform domain only) ----
  if (pathname === "/dashboard" || pathname.startsWith("/dashboard/")) {
    const expected = process.env.DASHBOARD_PASSWORD;

    // Fail safe: if no password is set, block the dashboard rather than expose it.
    if (!expected) {
      return new NextResponse(
        "Dashboard is not configured yet (missing DASHBOARD_PASSWORD).",
        { status: 403 }
      );
    }

    // Read the browser's "Basic" auth header: "Basic <base64>".
    const header = req.headers.get("authorization");
    if (header?.startsWith("Basic ")) {
      const encoded = header.slice("Basic ".length);
      const decoded = atob(encoded); // -> "username:password"
      const password = decoded.slice(decoded.indexOf(":") + 1);
      if (password === expected) {
        return NextResponse.next(); // correct password — allow through
      }
    }

    // Otherwise ask the browser to prompt for a username/password.
    return new NextResponse("Authentication required.", {
      status: 401,
      headers: { "WWW-Authenticate": 'Basic realm="Dashboard"' },
    });
  }

  return NextResponse.next();
}

// Run on every page EXCEPT the API, Next.js internals, and files with an
// extension (images, fonts, etc.) — those pass through untouched on any host.
export const config = {
  matcher: ["/((?!api|_next|favicon.ico|.*\\..*).*)"],
};

import { NextResponse } from "next/server";
import { verifySessionToken, SESSION_COOKIE_NAME } from "@/lib/auth";

// These write endpoints must stay public: login (or no one could log in) and
// the visitor-facing "submit a review" form.
const PUBLIC_WRITE_PATHS = new Set(["/api/auth/login", "/api/reviews"]);

export async function middleware(request) {
  const { pathname } = request.nextUrl;
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isAuthed = token ? await verifySessionToken(token) : false;

  if (pathname.startsWith("/admin") && pathname !== "/admin/login") {
    if (!isAuthed) {
      return NextResponse.redirect(new URL("/admin/login", request.url));
    }
    return NextResponse.next();
  }

  const isWrite = ["POST", "PATCH", "DELETE"].includes(request.method);
  if (pathname.startsWith("/api/") && isWrite && !PUBLIC_WRITE_PATHS.has(pathname)) {
    if (!isAuthed) {
      return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/:path*"],
};
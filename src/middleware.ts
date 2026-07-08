import { NextRequest, NextResponse } from "next/server";
import { verifyToken, COOKIE } from "@/lib/auth";

const PUBLIC_FILE = /\.(.*)$/;

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect admin pages and admin APIs (login is open)
  if (pathname.startsWith("/admin") || pathname.startsWith("/api/admin")) {
    const open = pathname === "/admin/login" || pathname === "/api/admin/login";
    if (!open) {
      const ok = await verifyToken(req.cookies.get(COOKIE)?.value);
      if (!ok) {
        if (pathname.startsWith("/api/")) {
          return NextResponse.json({ error: "unauthorized" }, { status: 401 });
        }
        return NextResponse.redirect(new URL("/admin/login", req.url));
      }
    }
    return NextResponse.next();
  }

  // Locale handling for public pages: default to Arabic
  if (
    !pathname.startsWith("/ar") &&
    !pathname.startsWith("/en") &&
    !pathname.startsWith("/api") &&
    !pathname.startsWith("/_next") &&
    !PUBLIC_FILE.test(pathname)
  ) {
    const url = req.nextUrl.clone();
    url.pathname = `/ar${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(url);
  }
  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

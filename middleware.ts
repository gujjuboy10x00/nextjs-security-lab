import { NextRequest, NextResponse } from "next/server";
import { verifyToken } from "@/lib/auth";

export function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl;

  // Protect /admin — role=admin required
  if (pathname.startsWith("/admin")) {
    const token = req.cookies.get("token")?.value;
    const user = token ? verifyToken(token) : null;

    // Vulnerability surface: test middleware bypass via
    //   - path encoding (%2fadmin, /admin/../admin)
    //   - x-forwarded-* header manipulation
    //   - cookie injection
    if (!user || (user as Record<string, unknown>).role !== "admin") {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  // Protect /dashboard — any authenticated user
  if (pathname.startsWith("/dashboard")) {
    const token = req.cookies.get("token")?.value;
    const user = token ? verifyToken(token) : null;
    if (!user) {
      return NextResponse.redirect(new URL("/login", req.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/dashboard/:path*"],
};

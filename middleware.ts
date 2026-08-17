import { NextRequest, NextResponse } from "next/server";

const roleRoutes: Record<string, string[]> = {
  "/dashboard/citizen": ["citizen", "admin"],
  "/dashboard/ambulance": ["ambulance", "admin"],
  "/dashboard/hospital": ["hospital", "admin"],
  "/dashboard/police": ["police", "admin"],
  "/command-center": ["admin"],
};

export function middleware(request: NextRequest) {
  const role = request.cookies.get("gh-role")?.value;
  const path = request.nextUrl.pathname;
  const protectedRoute = Object.keys(roleRoutes).find((route) => path.startsWith(route));
  // Demo access remains open until a role session exists. Once authenticated, role boundaries apply.
  if (protectedRoute && role && !roleRoutes[protectedRoute].includes(role)) {
    return NextResponse.redirect(new URL(`/dashboard/${role}`, request.url));
  }
  return NextResponse.next();
}

export const config = { matcher: ["/dashboard/:path*", "/command-center/:path*"] };

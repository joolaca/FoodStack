import { NextRequest, NextResponse } from "next/server";

const PUBLIC_PATHS = ["/login", "/register"];
const PROTECTED_PREFIXES = ["/restaurants", "/orders"];

export function middleware(request: NextRequest) {
  const token = request.cookies.get("foodstack_access_token")?.value;
  const { pathname } = request.nextUrl;

  const isPublicPath = PUBLIC_PATHS.includes(pathname);
  const isProtectedPath = PROTECTED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`));

  if (isProtectedPath && !token) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isPublicPath && token) {
    return NextResponse.redirect(new URL("/restaurants", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/login", "/register", "/restaurants/:path*", "/orders/:path*"],
};

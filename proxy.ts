import { NextRequest, NextResponse } from "next/server";
import { jwtVerify } from "jose";

const COOKIE_NAME = "daywise_session";

export async function proxy(request: NextRequest) {
  const token = request.cookies.get(COOKIE_NAME)?.value;
  const path = request.nextUrl.pathname;
  const protectedPath = path.startsWith("/dashboard") || path.startsWith("/tasks") || path.startsWith("/admin");

  if (!protectedPath) return NextResponse.next();
  if (!token) return NextResponse.redirect(new URL("/login", request.url));

  try {
    const secret = process.env.AUTH_SECRET;
    if (!secret || secret.length < 32) throw new Error("Invalid auth secret");
    const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
    if (path.startsWith("/admin") && payload.role !== "ADMIN") return NextResponse.redirect(new URL("/dashboard", request.url));
    if ((path.startsWith("/tasks") || path.startsWith("/dashboard")) && payload.role === "ADMIN") return NextResponse.redirect(new URL("/admin", request.url));
    return NextResponse.next();
  } catch {
    const response = NextResponse.redirect(new URL("/login", request.url));
    response.cookies.delete(COOKIE_NAME);
    return response;
  }
}

export const config = {
  matcher: ["/dashboard/:path*", "/tasks/:path*", "/admin/:path*"]
};

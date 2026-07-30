import { getToken } from "next-auth/jwt";
import { NextResponse } from "next/server";

const privateRoutes = ["/private", "/dashboard", "/secret"];
const adminRoutes = ["/dashboard"];

// This function can be marked `async` if using `await` inside
export async function proxy(req) {
  const pathname = req.nextUrl.pathname;
  const token = await getToken({ req });
  const isAuthenticated = Boolean(token);
  const isUser = token?.role === "user";
  const isAdmin = token?.role === "admin";
  const isPrivate = privateRoutes.some((route) => pathname.startsWith(route));
  const isAdminRoute = adminRoutes.some((route) => pathname.startsWith(route));

  console.log({
    token,
    isAuthenticated,
    pathname,
    isUser,
    isAdmin,
    isPrivate,
    isAdminRoute,
  });

  if (!isAuthenticated && isPrivate) {
    const loginUrl = new URL("/api/auth/signin", req.url);
    loginUrl.searchParams.set("callbackUrl", pathname);
    return NextResponse.redirect(loginUrl);
  }

  if (!isAdmin && isAuthenticated && isAdminRoute) {
    return NextResponse.redirect(new URL("/forbidden", req.url));
  }

  // return NextResponse.redirect(new URL("/home", request.url));
  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: ["/private/:path*", "/dashboard/:path*", "/secret/:path*"],
};

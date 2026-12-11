import { withAuth } from "next-auth/middleware";
import { NextResponse, type NextFetchEvent, type NextRequest } from "next/server";

const SENSITIVE_PREFIXES = [
  "/.env",
  "/.git",
  "/.next/server",
  "/adapters",
  "/node_modules",
  "/prisma",
  "/scripts",
  "/src",
  "/tests",
  "/package.json",
  "/package-lock.json",
  "/tsconfig.json",
  "/next.config",
];

const authMiddleware = withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    if (req.nextUrl.pathname.startsWith("/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/login?error=admin_required", req.url));
    }
    return NextResponse.next();
  },
  {
    callbacks: {
      authorized: ({ token }) => Boolean(token),
    },
  }
);

export function proxy(req: NextRequest, event: NextFetchEvent) {
  const pathname = req.nextUrl.pathname.toLowerCase();

  // Explicitly block any probe to repository internals or config files
  if (SENSITIVE_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return new NextResponse("Not Found", { status: 404 });
  }

  const isProtected = pathname.startsWith("/admin") || pathname.startsWith("/portal");
  if (!isProtected) {
    return NextResponse.next();
  }

  if (process.env.NODE_ENV === "production" && !process.env.NEXTAUTH_SECRET) {
    return NextResponse.redirect(new URL("/login?error=auth_not_configured", req.url));
  }

  return (authMiddleware as (r: NextRequest, e: NextFetchEvent) => ReturnType<typeof NextResponse.next>)(
    req,
    event
  );
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};

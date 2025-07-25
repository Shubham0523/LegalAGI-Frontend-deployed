import { clerkMiddleware, createRouteMatcher } from "@clerk/nextjs/server";
import { clerkClient } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

const isProtectedRoute = createRouteMatcher([
  //   "/dashboard(.*)",
]);

export default clerkMiddleware(async (auth, req) => {
  // const user = await currentUser()
  const { userId, redirectToSignIn } = await auth();
  const client = await clerkClient();
  const pathName = req.nextUrl.pathname;

  if (!userId && isProtectedRoute(req)) {
    return redirectToSignIn();
  }

  if (!userId && pathName.includes("/admin")) {
    return NextResponse.redirect(new URL("/", req.url));
  }

  if (userId) {
    const user = await client.users.getUser(userId || "");
    // If path is /admin and user is not admin, redirect
    if (pathName.includes("/admin") && user.publicMetadata.role !== "admin") {
      return NextResponse.redirect(new URL("/", req.url));
    }
  }
});

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    "/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)",
    // Always run for API routes
    "/(api|trpc)(.*)",
    "/admin",
    "/admin/:path*",
  ],
  publicRoutes: ["/signup(.*)"],
};

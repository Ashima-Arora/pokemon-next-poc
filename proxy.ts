import { NextRequest, NextResponse } from "next/server";
import { cookieName, isSignedIn } from "./lib/session";

export function proxy(request: NextRequest) {
  const loggedIn = isSignedIn(request.cookies.get(cookieName)?.value);
  if (request.nextUrl.pathname === "/" ? !loggedIn : loggedIn)
    return NextResponse.next();
  // Reject before a loading boundary can commit a streamed 200 response.
  return new NextResponse(
    '<!doctype html><html lang="en"><meta name="viewport" content="width=device-width"><title>Page not found</title><main style="max-width:36rem;margin:18vh auto;padding:2rem;font:1.2rem system-ui;color:#143b38"><h1>404</h1><p>Page not found.</p><a href="' +
      (loggedIn ? "/random-pokemon" : "/") +
      '">Return to field guide</a></main></html>',
    {
      status: 404,
      headers: {
        "Content-Type": "text/html; charset=utf-8",
        "Cache-Control": "private, no-store",
        Vary: "Cookie",
      },
    },
  );
}
export const config = {
  matcher: [
    "/",
    "/random-pokemon",
    "/pokemon-list",
    "/favourite-pokemon",
    "/pokemon-details",
  ],
};

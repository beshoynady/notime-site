import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { routing } from "./i18n/routing";
import { isKnownPath, NOT_FOUND_PATH } from "./lib/known-paths";

/** Sends a visitor without a locale in the path to /en or /ar (next-intl's locale detection). */
const withLocale = createMiddleware(routing);

/** Adds the locale where it is missing, and shows the language's 404 page at an address with no page. */
export default function proxy(request: NextRequest) {
  const locale = routing.locales.find((l) => request.nextUrl.pathname.startsWith(`/${l}/`));
  if (locale && !isKnownPath(request.nextUrl.pathname)) return NextResponse.rewrite(new URL(`/${locale}${NOT_FOUND_PATH}`, request.url));
  return withLocale(request);
}

export const config = {
  // Skip Next internals and any file with an extension (images, fonts, favicon).
  matcher: "/((?!_next|_vercel|.*\\..*).*)",
};

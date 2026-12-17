import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/** Sends a visitor without a locale in the path to /en or /ar (next-intl's locale detection). */
export default createMiddleware(routing);

export const config = {
  // Skip Next internals and any file with an extension (images, fonts, favicon).
  matcher: "/((?!_next|_vercel|.*\\..*).*)",
};

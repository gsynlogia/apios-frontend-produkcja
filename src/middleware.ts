import { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { routing } from "./i18n/routing";

/**
 * next-intl middleware — routing locale:
 *  - PL bez prefiksu (default), URL niezmienione
 *  - /en/... z prefiksem dla EN
 *
 * Matcher EXCLUDE: api, _next, pliki z rozszerzeniem (statyki).
 *
 * Wrapper na createMiddleware **stripuje wewnetrzny port kontenera** z redirect
 * Location header. Powod: Next.js generuje absolute URL z `request.url`, ktory za
 * reverse proxy (Caddy) zawiera wewnetrzny port kontenera. Stripowanie tutaj
 * zamienia Location na relatywny — przegladarka uzywa hosta z paska adresu.
 */
const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const response = intlMiddleware(request);
  const location = response.headers.get("location");
  if (location) {
    // Strip port z absolute URL (np. https://apios.synlogia.dev:3040/en/X → /en/X).
    // Konwersja na relatywny URL — browser uzywa hosta z paska adresu.
    const stripped = location.replace(/^https?:\/\/[^/]+/, "");
    if (stripped !== location) {
      response.headers.set("location", stripped);
    }
  }
  return response;
}

export const config = {
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};

import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { LANG_COOKIE, resolveLanguageFromCountry } from "@/config/i18n";

/**
 * Detección de idioma por geolocalización (Vercel).
 *
 * Vercel inyecta `x-vercel-ip-country` en cada request del edge. Aquí lo
 * traducimos a "es" | "en" y lo dejamos en una cookie que el cliente lee al
 * montar. El HTML sigue renderizándose estáticamente en español, así que el SEO
 * en español (mercado Lima/Perú) no se ve afectado por el país del crawler.
 *
 * Si la cookie ya existe respetamos la elección previa del usuario.
 *
 * En Next.js 16 este archivo se llama `proxy.ts` (antes `middleware.ts`).
 */
export function proxy(request: NextRequest) {
  const response = NextResponse.next();

  if (request.cookies.has(LANG_COOKIE)) return response;

  const country = request.headers.get("x-vercel-ip-country");

  response.cookies.set(LANG_COOKIE, resolveLanguageFromCountry(country), {
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
    sameSite: "lax",
  });

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|images|favicon.ico|robots.txt|sitemap.xml).*)",
  ],
};

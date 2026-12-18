import { NextResponse, type NextRequest } from "next/server";

const locales = ["de", "fr", "ro", "ru", "it", "pl"] as const;
type Locale = "en" | (typeof locales)[number];
const excluded = ["/api", "/admin", "/_next", "/account", "/login", "/forgot-password"];

function isLocale(value: string | undefined): value is Locale {
  return value === "en" || locales.includes(value as (typeof locales)[number]);
}

function saveLocale(response: NextResponse, locale: Locale) {
  const options = { path: "/", maxAge: 60 * 60 * 24 * 365, sameSite: "lax" as const };
  response.cookies.set("via-blue-language", locale, options);
  response.cookies.set("via-blue-language-selected", locale, options);
  return response;
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const segments = pathname.split("/");
  const candidate = segments[1];

  if (candidate === "en") {
    const target = request.nextUrl.clone();
    target.pathname = "/" + segments.slice(2).join("/");
    return saveLocale(NextResponse.redirect(target), "en");
  }

  if (locales.includes(candidate as (typeof locales)[number])) {
    const locale = candidate as (typeof locales)[number];
    const internalPath = "/" + segments.slice(2).join("/");
    if (excluded.some((path) => internalPath === path || internalPath.startsWith(path + "/"))) {
      const target = request.nextUrl.clone();
      target.pathname = internalPath;
      return saveLocale(NextResponse.redirect(target), locale);
    }

    const target = request.nextUrl.clone();
    target.pathname = internalPath === "/" ? "/" : internalPath;
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-via-blue-locale", locale);
    requestHeaders.set("x-via-blue-original-path", internalPath);
    return saveLocale(NextResponse.rewrite(target, { request: { headers: requestHeaders } }), locale);
  }

  // Only the explicit-selection cookie is trusted. The old language cookie
  // may contain a stale Romanian choice from the previous implementation.
  const selectedLocale = request.cookies.get("via-blue-language-selected")?.value;
  const locale: Locale = isLocale(selectedLocale) ? selectedLocale : "en";

  if (excluded.some((path) => pathname === path || pathname.startsWith(path + "/"))) {
    const requestHeaders = new Headers(request.headers);
    requestHeaders.set("x-via-blue-original-path", pathname);
    return saveLocale(NextResponse.next({ request: { headers: requestHeaders } }), locale);
  }

  if (locale !== "en") {
    const target = request.nextUrl.clone();
    target.pathname = `/${locale}${pathname === "/" ? "" : pathname}`;
    return NextResponse.redirect(target);
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-via-blue-original-path", pathname);
  return saveLocale(NextResponse.next({ request: { headers: requestHeaders } }), "en");
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt|.*\\..*).*)"],
};

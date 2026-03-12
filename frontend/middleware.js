import { NextResponse } from "next/server";
import { tryRefreshToken } from "@/lib/auth";

const cmsPublicPaths = ["/cms/auth/login", "/cms/auth/register", "/cms/auth/forgot"];
const publicPaths = ["/public/auth/login", "/public/auth/register", "/public/auth/forgot"];

export async function middleware(request) {
    const pathname = request.nextUrl.pathname;
    const response = NextResponse.next();
    const url = request.nextUrl.clone();

    if (pathname === "/") {
        url.pathname = "/cms";
        return NextResponse.redirect(url);
    }

    /**
     * CMS rules
     */
    if (pathname.startsWith("/cms")) {
        const cmsToken = request.cookies.get("cms_access_token")?.value;

        if (cmsToken && (pathname === "/cms" || pathname.startsWith("/cms/auth/login"))) {
            url.pathname = "/cms/dashboard";
            return NextResponse.redirect(url);
        }

        if (!cmsPublicPaths.some(path => pathname.startsWith(path))) {
            if (!cmsToken) {
                const success = await tryRefreshToken(request.nextUrl.origin, "cms");
                if (!success) {
                    url.pathname = "/cms/auth/login";
                    return NextResponse.redirect(url);
                }
            }
        }
    }

    /**
    * Public rules (student area)
    */
    if (pathname.startsWith("/public/student")) {
        const publicToken = request.cookies.get("public_access_token")?.value;

        if (publicToken && (pathname === "/public/student" || pathname.startsWith("/public/auth/login"))) {
            url.pathname = "/public/student/progress";
            return NextResponse.redirect(url);
        }

        if (!publicPaths.some(path => pathname.startsWith(path))) {
            if (!publicToken) {
                const success = await tryRefreshToken(request.nextUrl.origin, "public");
                if (!success) {
                    url.pathname = "/public/auth/login";
                    return NextResponse.redirect(url);
                }
            }
        }
    }

    return response;
}

export const config = {
    matcher: ["/((?!api|_next|.*\\..*).*)"],
};
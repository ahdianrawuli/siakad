import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import { tryRefreshToken } from "@/lib/auth";

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET || "rahasia_super";

export async function GET(req) {
    const cookieStore = cookies();
    let accessToken = cookieStore.get("cms_access_token")?.value || null;
    const refreshToken = cookieStore.get("cms_refresh_token")?.value || null;

    if (!accessToken && refreshToken) {
        const refreshed = await tryRefreshToken(req);
        if (refreshed) {
            accessToken = cookieStore.get("cms_access_token")?.value || null;
        }
    }

    try {
        if (!accessToken) {
            return NextResponse.json(
                { success: false, message: "Not Authenticated" },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(accessToken, JWT_SECRET);

        const access = {
            cms_access_token: accessToken,
            cms_refresh_token: refreshToken,
            user: decoded.data
        };

        return NextResponse.json({ success: true, access });
    } catch (error) {
        console.error("JWT error:", error.message);

        if (refreshToken) {
            const refreshed = await tryRefreshToken(req);
            if (refreshed) {
                const newAccessToken = cookieStore.get("cms_access_token")?.value;
                if (newAccessToken) {
                    const decodedNew = jwt.verify(newAccessToken, JWT_SECRET);
                    return NextResponse.json({
                        success: true,
                        access: {
                            cms_access_token: newAccessToken,
                            cms_refresh_token: refreshToken,
                            user: decodedNew.data,
                        },
                    });
                }
            }
        }

        return NextResponse.json(
            { success: false, message: "Invalid or expired token" },
            { status: 401 }
        );
    }
}
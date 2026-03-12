import { NextResponse } from "next/server";
import Users from "@api/users";

export async function POST(req) {
    try {
        const body = await req.json();
        const source = body.source === "public" ? "public" : "cms";
        const refreshToken = req.cookies.get(`${source}_refresh_token`)?.value;

        if (!refreshToken) {
            return NextResponse.json(
                { success: false, message: "Refresh token missing" },
                { status: 401 }
            );
        }

        const response = await Users.token.refresh({ refresh_token: refreshToken });
        
        if (!response.success) {
            return NextResponse.json(
                { success: false, message: "Invalid refresh token" },
                { status: 401 }
            );
        }

        const accessTokenRefresh = response?.data?.access_token
        const res = NextResponse.json({
            success: true,
            data: {
                access_token: accessTokenRefresh,
                refresh_token: refreshToken
            }
        });

        // Set cookie access_token baru
        res.cookies.set(`${source}_access_token`, accessTokenRefresh, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60, // 15 menit
        });

        return res;
    } catch (err) {
        console.error("Refresh token error:", err);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
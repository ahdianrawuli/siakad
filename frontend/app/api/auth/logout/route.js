import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST(req) {
    const body = await req.json();
    const { source = 'cms' } = body;
    const res = NextResponse.json({ success: true, message: "Logout berhasil" });

    res.cookies.set(`${source}_access_token`, "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
    });

    res.cookies.set(`${source}_refresh_token`, "", {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        path: "/",
        maxAge: 0,
    });

    return res;
}
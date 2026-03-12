import { NextResponse } from "next/server";

export async function POST(req, res) {
    try {
        const body = await req.json();
        const { access_token, refresh_token, source = 'cms' } = body;

        if (!access_token || !refresh_token) {
            return NextResponse.json(
                { success: false, message: "Tokens missing" },
                { status: 400 }
            );
        }
        const res = NextResponse.json({ success: true });

        // Simpan ke cookie
        res.cookies.set(`${source}_access_token`, access_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60, // 1 jam
        });

        res.cookies.set(`${source}_refresh_token`, refresh_token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            path: "/",
            maxAge: 60 * 60, // 7 hari
        });

        return res;
    } catch (err) {
        console.error(err);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.NEXT_PUBLIC_JWT_SECRET || "rahasia_super";

export async function POST(req, res) {
    try {
        const body = await req.json();
        const { token } = body

        if (!token) {
            return NextResponse.json(
                { success: false, message: "Not Authenticated" },
                { status: 401 }
            );
        }

        const decoded = jwt.verify(token, JWT_SECRET);

        return NextResponse.json({ success: true, data: {
            user: decoded?.data
        } });
    } catch (error) {
        console.error("JWT error:", error.message);
        return NextResponse.json(
            { success: false, message: "Internal Server Error" },
            { status: 500 }
        );
    }
}
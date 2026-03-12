"use client";

import { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { useAuth } from "./auth.provider";
import LayoutLoader from "@/components/layout-loader";

export default function ProtectedRoute({ children }) {
    const router = useRouter();
    const pathname = usePathname();
    const { user, hydrated } = useAuth();

    useEffect(() => {
        // Tunggu sampai store hydrated
        if (!hydrated) return;

        // Kalau belum login dan bukan di /auth/*
        if (!user && !pathname.startsWith("/cms/auth")) {
            router.replace("/cms/auth/login");
        }
    }, [hydrated, user, pathname, router]);

    return children;
}
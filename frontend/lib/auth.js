"use client";

import { useRouter } from "next/navigation";
import { useMenuStore } from "@/store/menu.store";
import { userPublicAuthStore } from "@/store/public.auth.store";

export function userLogout() {
    const router = useRouter();

    const logout = async () => {
        try {
            const res = await fetch("/api/auth/logout", {
                method: "POST",
                body: JSON.stringify({
                    source: 'cms'
                }),
                credentials: "include",
            });

            const data = await res.json();

            if (data.success) {
                useMenuStore.getState().clearMenus();

                router.push("/cms/auth/login");
            } else {
                console.error("Gagal logout:", data.message);
            }
        } catch (err) {
            console.error("Error logout:", err);
        }
    };

    return logout;
}

export function studentLogout() {
    const router = useRouter();

    const logout = async () => {
        try {
            const res = await fetch("/api/auth/logout", {
                method: "POST",
                body: JSON.stringify({
                    source: 'public'
                }),
                credentials: "include", 
            });

            const data = await res.json();

            if (data.success) {
                userPublicAuthStore.getState().logout();

                router.push("/public/auth/login");
            } else {
                console.error("Gagal logout:", data.message);
            }
        } catch (err) {
            console.error("Error logout:", err);
        }
    }

    return logout;
}

export const tryRefreshToken = async (origin = "", source = "cms") => {
    try {
        const url = origin ? `${origin}/api/auth/refresh-token` : "/api/auth/refresh-token";
        const res = await fetch(url, {
            method: "POST",
            body: JSON.stringify({
                source: source
            }),
            credentials: "include",
        });
        if (!res.ok) return null;

        const data = await res.json();
        return data.success || null;
    } catch (err) {
        console.error("Refresh token failed", err);
        return null;
    }
};
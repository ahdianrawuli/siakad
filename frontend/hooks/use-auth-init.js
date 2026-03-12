import { useEffect } from "react";
import { userPublicAuthStore } from "@/store/public.auth.store";

export function userAuthInit() {
    const { tokenExpiry, logout, hydratedPublic } = userPublicAuthStore();

    useEffect(() => {
        if (!hydratedPublic) return;

        if (!tokenExpiry || Date.now() > tokenExpiry) {
            logout();
        }
    }, [hydratedPublic, tokenExpiry, logout]);
}
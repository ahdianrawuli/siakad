import { useEffect } from "react";
import { userPublicAuthStore } from "@/store/public.auth.store";
import { useRouter, usePathname } from "next/navigation";

export function userAuthSync() {
    const logout = userPublicAuthStore((s) => s.logout);
    const router = useRouter();
    const pathname = usePathname();

    useEffect(() => {
        const handler = (e) => {
            if (e.key === "auth:logout") {
                logout();

                if (pathname.startsWith("/public/student")) {
                    router.push("/public/auth/login");
                }
            }
        };
        window.addEventListener("storage", handler);
        return () => window.removeEventListener("storage", handler);
    }, [logout, router]);
}
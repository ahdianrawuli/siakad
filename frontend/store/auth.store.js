import { create } from "zustand";
import { persist } from "zustand/middleware";

async function fetchNewAccessToken(refreshToken) {
    try {
        const res = await fetch("/api/auth/refresh-token", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ source: "cms" }),
        });

        if (!res.ok) throw new Error("Refresh token gagal");
        return res.json();
    } catch (err) {
        console.error("Error refresh token:", err);
        return null;
    }
}

export const userAuthStore = create(
    persist(
        (set, get) => ({
            user: null,
            accessToken: null,
            refreshToken: null,
            tokenExpiry: null,
            hydrated: false,

            setAuth: ({ user, accessToken, refreshToken, expiresIn }) => {
                const expiryTime = Date.now() + expiresIn * 1000;
                set({
                    user,
                    accessToken,
                    refreshToken,
                    tokenExpiry: expiryTime,
                });
            },

            isTokenExpired: () => {
                const { tokenExpiry } = get();
                if (!tokenExpiry) return true;
                return Date.now() >= tokenExpiry - 5000;
            },

            /**
             * ✅ Auto refresh token
             */
            checkAndRefreshToken: async () => {
                const { accessToken, refreshToken, isTokenExpired, setAuth, logout } = get();

                if (accessToken && !isTokenExpired()) {
                    return accessToken;
                }

                if (!refreshToken) {
                    logout();
                    return null;
                }

                const responseRefresh = await fetchNewAccessToken(refreshToken);

                if (!responseRefresh?.success) { 
                    logout();
                    return null;
                }

                const { access_token, refresh_token } = responseRefresh.data;

                const decoded = JSON.parse(atob(access_token.split(".")[1]));

                setAuth({
                    user: decoded?.data,
                    accessToken: access_token,
                    refreshToken: refresh_token || refreshToken,
                    expiresIn: decoded.exp - Math.floor(Date.now() / 1000),
                });

                return access_token;
            },

            logout: () =>
                set({
                    user: null,
                    accessToken: null,
                    refreshToken: null,
                    tokenExpiry: null,
                }),

            setHydrated: (status) => set({ hydrated: status }),
        }),
        {
            name: "cms-auth-storage",
            onRehydrateStorage: () => (state) => {
                state?.setHydrated(true);
            },
        }
    )
);
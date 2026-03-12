import { create } from "zustand";
import { persist } from "zustand/middleware";

async function fetchNewAccessToken(refreshToken) {
    try {
        const res = await fetch("/api/auth/refresh-token", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ refreshToken }),
        });
        if (!res.ok) throw new Error("Refresh token gagal");
        return res.json();
    } catch (err) {
        console.error("Error refresh token:", err);
        return null;
    }
}

export const userPublicAuthStore = create(
    persist(
        (set, get) => ({
            userPublic: null,
            accessTokenPublic: null,
            refreshTokenPublic: null,
            tokenExpiry: null,
            hydratedPublic: false,

            setAuth: ({ user, accessToken, refreshToken, expiresIn }) => {
                const expiryTime = Date.now() + expiresIn * 1000;
                set({
                    userPublic: user,
                    accessTokenPublic: accessToken,
                    refreshTokenPublic: refreshToken,
                    tokenExpiry: expiryTime,
                });
            },

            checkAndRefreshToken: async () => {
                const { accessTokenPublic, refreshTokenPublic, tokenExpiry, logout } = get();

                if (!accessTokenPublic || !refreshTokenPublic || !tokenExpiry) return null;

                if (Date.now() < tokenExpiry - 5000) {
                    return accessTokenPublic;
                }

                const newTokens = await fetchNewAccessToken(refreshTokenPublic);
                if (!newTokens) {
                    logout();
                    return null;
                }

                const { accessToken, refreshToken, expiresIn } = newTokens;
                get().setAuth({
                    user: get().userPublic,
                    accessToken,
                    refreshToken,
                    expiresIn,
                });

                return accessToken;
            },

            logout: () => {
                set({
                    userPublic: null,
                    accessTokenPublic: null,
                    refreshTokenPublic: null,
                    tokenExpiry: null,
                });
                localStorage.removeItem("public-auth-storage");
                localStorage.setItem("auth:logout", Date.now().toString());
            },

            setHydrated: (statusPublic) => set({ hydratedPublic: statusPublic }),
        }),
        {
            name: "public-auth-storage",
            onRehydrateStorage: () => (state) => {
                state?.setHydrated(true);
            },
        }
    )
);
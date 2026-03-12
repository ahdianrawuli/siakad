"use client";

import React, { createContext, useContext, useEffect } from "react";
import { useLoadingStore } from "@/store";
import { userAuthStore } from "@/store/auth.store";
import { requestForToken } from "@/lib/firebase";

import Users from '@api/users'

const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const setLoading = useLoadingStore((state) => state.setLoading);

    const {
        user,
        accessToken,
        refreshToken,
        hydrated,
        setHydrated,
        checkAndRefreshToken,
        logout,
    } = userAuthStore();

    useEffect(() => {
        const checkAuth = async () => {
            try {
                setLoading(true);

                const token = await checkAndRefreshToken();
                if (!token) {
                    logout();
                }
            } catch (err) {
                logout();
            } finally {
                setHydrated(true);
                setLoading(false);
            }
        };

        checkAuth();
    }, [checkAndRefreshToken, logout, setHydrated, setLoading]);

    useEffect(() => {
        const registerFcmToken = async () => {
            if (!accessToken || !user) return;

            try {
                const fcmToken = await requestForToken();
                if (!fcmToken) {
                    return;
                }

                if (fcmToken) {
                    await Users.token.upsertFcm({
                        fcm_token: fcmToken
                    })
                }
            } catch (error) {
                console.error("❌ Gagal register FCM token:", error);
            }
        };

        registerFcmToken();
    }, [user, accessToken]);

    return (
        <AuthContext.Provider
            value={{
                user,
                accessToken,
                refreshToken,
                hydrated,
                ready: hydrated && !!accessToken,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
export default AuthProvider;
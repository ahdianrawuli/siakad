"use client";
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import AuthProvider from "@/provider/auth.provider";
import ProtectedRoute from "@/provider/protected.route";
import TanstackProvider from "@/provider/providers.client";
import Providers from "@/provider/providers";
import DirectionProvider from "@/provider/direction.provider";
import DashBoardLayoutProvider from "@/provider/dashboard.layout.provider";
import { CmsUserSchoolProvider } from "@/provider/cms.school.provider";
import { showToast } from "@/components/customize/toast";
import { initFCM } from "@/firebase/firebaseMessaging";

const VAPID_KEY = process.env.NEXT_PUBLIC_FIREBASE_VAPID_KEY;

export default function CmsLayoutClient({ children }) {
    const pathname = usePathname();
    const isAuthPage = pathname.startsWith("/cms/auth");

    const fcmInitialized = useRef(false);

    useEffect(() => {
        if (typeof window === "undefined") return;
        if (fcmInitialized.current) return;

        fcmInitialized.current = true;

        // ----- Background notifications -----
        const channel = new BroadcastChannel("notifications");
        const handleBackgroundMessage = (event) => {
            const payload = event.data;
            const title = payload?.notification?.title || "Notifikasi Baru";
            let body = payload?.notification?.body || "Anda memiliki notifikasi baru.";

            try { body = JSON.parse(body); } catch { }

            showToast("info",
                <div className="flex flex-col">
                    <span>{title}</span>
                    <span className="uppercase font-semibold">{body.title}</span>
                    <span className="text-gray-700">
                        {body.subtitle && `${body.subtitle} : ${body?.student?.name}`}
                    </span>
                </div>, 20000
            );
        };
        channel.onmessage = handleBackgroundMessage;

        // ----- Foreground notifications -----
        const handleForegroundMessage = (payload) => {
            const title = payload.notification?.title || "Notifikasi Baru";
            let body = payload?.notification?.body || "Anda memiliki notifikasi baru.";

            try { body = JSON.parse(body); } catch { }
            showToast("info",
                <div className="flex flex-col">
                    <span>{title}</span>
                    <span className="uppercase font-semibold">{body.title}</span>
                    <span className="text-gray-700">
                        {body.subtitle && `${body.subtitle} : ${body?.student?.name}`}
                    </span>
                </div>, 20000
            );
        };

        initFCM(VAPID_KEY, handleForegroundMessage);

        return () => channel.close();
    }, []);

    if (isAuthPage) return children;

    return (
        <AuthProvider>
            <ProtectedRoute>
                <TanstackProvider>
                    <Providers>
                        <DirectionProvider>
                            <DashBoardLayoutProvider>
                                <CmsUserSchoolProvider>
                                    {children}
                                </CmsUserSchoolProvider>
                            </DashBoardLayoutProvider>
                        </DirectionProvider>
                    </Providers>
                </TanstackProvider>
            </ProtectedRoute>
        </AuthProvider>
    );
}
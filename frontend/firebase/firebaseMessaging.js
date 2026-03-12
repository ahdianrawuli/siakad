// /firebase/firebaseMessaging.js
"use client";

import { getMessaging, getToken, onMessage, isSupported } from "firebase/messaging";
import { app } from "./firebaseInit";

export async function initFCM(vapidKey, onForegroundMessage) {
    if (typeof window === "undefined") return null;

    const supported = await isSupported();
    if (!supported) {
        console.warn("Browser tidak mendukung Firebase Messaging");
        return null;
    }

    try {
        // ✅ Reuse SW jika sudah ada
        const registration = await navigator.serviceWorker.getRegistration()
            || await navigator.serviceWorker.register("/firebase-messaging-sw.js");

        const messaging = getMessaging(app);

        // ✅ Simpan token agar tidak berubah tiap refresh
        let token = localStorage.getItem("fcmToken");
        if (!token) {
            token = await getToken(messaging, {
                vapidKey,
                serviceWorkerRegistration: registration,
            });
            localStorage.setItem("fcmToken", token);
        }

        // Listener foreground
        onMessage(messaging, (payload) => {
            console.log("📩 Pesan foreground:", payload);
            onForegroundMessage?.(payload);
        });

        return token;
    } catch (err) {
        console.error("❌ Gagal inisialisasi FCM:", err);
        return null;
    }
}
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.14.1/firebase-messaging-compat.js");

firebase.initializeApp({
    apiKey: "AIzaSyD-m2GOuE3o8Wy9XkcI_uQTARDtzdPOilI",
    authDomain: "siakad-73f07.firebaseapp.com",
    projectId: "siakad-73f07",
    storageBucket: "siakad-73f07.firebasestorage.app",
    messagingSenderId: "380183308379",
    appId: "1:380183308379:web:bb644a134b559d6513377e"
});

const messaging = firebase.messaging();

// 🟩 Listener notifikasi saat background
messaging.onBackgroundMessage((payload) => {
    console.log("📩 [SW] Background message received:", payload);

    const title = payload.notification?.title || "Notifikasi Baru";
    let body = payload.notification?.body || "Anda memiliki notifikasi baru.";

    try {
        body = JSON.parse(body);
    } catch {
        body = { title: body };
    }

    const messageText = body.subtitle && body.student?.name
        ? `${body.subtitle} : ${body.student?.name}`
        : body.title || "Notifikasi baru diterima.";

    const notificationOptions = {
        body: messageText,
        icon: "/firebase-logo.png",
        data: payload.data || {},
        tag: payload.messageId || Date.now().toString(),
    };

    self.registration.showNotification(title, notificationOptions);

    const channel = new BroadcastChannel("notifications");
    channel.postMessage(payload);
});

// 🔹 Opsional: jika user klik notifikasi sistem
self.addEventListener("notificationclick", (event) => {
    event.notification.close();

    // buka tab tertentu atau fokus tab yang sudah ada
    event.waitUntil(
        clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
            for (const client of clientList) {
                if (client.url.includes("/cms")) {
                    client.focus();
                    return;
                }
            }
            // kalau belum ada tab /cms, buka baru
            clients.openWindow("/cms");
        })
    );
});
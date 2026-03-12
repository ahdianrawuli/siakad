import admin from "firebase-admin";

import serviceAccount from "../source/siakad-parabek-8c5c0-firebase-adminsdk-fbsvc-95d428c68b.json"

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccount as admin.ServiceAccount),
    });
}

export const firebaseAdmin = admin;
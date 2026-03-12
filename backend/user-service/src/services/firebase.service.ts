import admin from 'firebase-admin';
import fs from 'fs';
import path from 'path';

const keyFile = process.env.FIREBASE_KEY_FILENAME;

if (!keyFile) {
    throw new Error('FIREBASE_KEY_FILENAME not found in .env');
}

const serviceAccountPath = path.resolve(keyFile);

if (!admin.apps.length) {
    admin.initializeApp({
        credential: admin.credential.cert(serviceAccountPath),
    });
}

export const firestore = admin.firestore();
export const messaging = admin.messaging();
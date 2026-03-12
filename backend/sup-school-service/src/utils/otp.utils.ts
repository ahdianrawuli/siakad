import redis from '../config/redis.config';
import { sendWa } from '../services/api-client/master.client';
import apiClient from './api-client.utils';

async function generateOtp(identifier: string) {
    const digits = '0123456789';
    let otp = '';
    for (let i = 0; i < Number(process.env.OTP_LENGTH); i++) {
        otp += digits[Math.floor(Math.random() * 10)];
    }

    await redis.set(`otp_${identifier}`, otp, 'EX', Number(process.env.OTP_EXPIRY_TIME))

    return otp;
}

async function verifyOtp(identifier: string, otp: string) {
    const storedOtp = await redis.get(`otp_${identifier}`);

    if (storedOtp && storedOtp === otp) {
        return true
    }

    return false
}

async function sendAndGenerateOtp(to: string): Promise<any> {
    const otp = await generateOtp(to)

    const sendOtp = await sendWa(
        'OTP',
        to,
        `Kode OTP Anda adalah ${otp}. Berlaku 5 menit. Jangan bagikan kode ini kepada siapa pun.`
    )

    return sendOtp
}

export {
    generateOtp,
    verifyOtp,
    sendAndGenerateOtp,
}
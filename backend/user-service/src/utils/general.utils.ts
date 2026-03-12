import {
    validatePhoneNumberLength,
    isValidPhoneNumber,
    parsePhoneNumberFromString,
    PhoneNumber,
} from 'libphonenumber-js'
import HttpError from './error-handler.utils'

async function validatePhoneNumber(phone_number: string): Promise<string> {
    if (isValidPhoneNumber(phone_number, 'ID')) {
        const validPhone = parsePhoneNumberFromString(phone_number, 'ID')

        if (validPhone) return validPhone?.number
    }

    return 'NOT_VALID'
}

async function validatePhoneNumberSanitazed(phone_number: string): Promise<string> {
    if (!phone_number) return "NOT_VALID";

    let normalized = phone_number.trim();

    // 1️⃣ jika diawali 0 → ganti jadi +62
    if (normalized.startsWith("0")) {
        normalized = "+62" + normalized.slice(1);
    }

    // 2️⃣ jika hanya angka & diawali 8 → tambahkan +62
    else if (/^8\d+/.test(normalized)) {
        normalized = "+62" + normalized;
    }

    // 3️⃣ jika diawali 62 tanpa +
    else if (normalized.startsWith("62")) {
        normalized = "+" + normalized;
    }

    const parsed = parsePhoneNumberFromString(normalized, "ID");

    if (parsed && parsed.isValid()) {
        return parsed.number; //
    }

    return "NOT_VALID";
}

function generatePagination(page: number | null | undefined, limit: number | null | undefined) {
    const iPage = page || 1
    const iLimit = limit || 10

    const skip = (iPage * iLimit) - iLimit

    return {
        take: Number(iLimit),
        skip,
    }
}

function generateOrderBy(sort: string | null | undefined): any {
    if (sort) {
        const splitted = sort.split(':')

        return {
            [splitted[0]]: splitted[1]
        }
    }

    return {
        created_at: 'desc'
    }
}

function generateTotalPage(total_count: number, limit: number): number {
    return Math.ceil(total_count / limit)
}

function generateRandomPasswordNumber(length: number = 6): string {
    const characters = '0123456789';
    let result = '';

    for (let i = 0; i < length; i++) {
        result += characters.charAt(Math.floor(Math.random() * characters.length));
    }

    return result;
}

function generateRandomPassword(): string {
    const upper = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const lower = 'abcdefghijklmnopqrstuvwxyz';
    const numbers = '0123456789';
    const symbols = '!@#$%^&*()-_=+[]{}|;:,.<>?';
    const all = upper + lower + numbers + symbols;

    let password = '';
    password += upper[Math.floor(Math.random() * upper.length)];
    password += lower[Math.floor(Math.random() * lower.length)];
    password += numbers[Math.floor(Math.random() * numbers.length)];
    password += symbols[Math.floor(Math.random() * symbols.length)];

    for (let i = 4; i < 8; i++) {
        password += all[Math.floor(Math.random() * all.length)];
    }

    // Shuffle password to ensure random order
    return password
        .split('')
        .sort(() => 0.5 - Math.random())
        .join('');
}

function formatDateTime(input: string | Date, locale: string = "id-ID"): string {
    const date =
        typeof input === "string"
            ? new Date(input.replace(" ", "T")) // ubah ke format ISO
            : input

    const day = String(date.getDate()).padStart(2, "0")
    const month = date.toLocaleString("id-ID", { month: "short" })
    const year = date.getFullYear()
    const hours = String(date.getHours()).padStart(2, "0")
    const minutes = String(date.getMinutes()).padStart(2, "0")
    const seconds = String(date.getSeconds()).padStart(2, "0")

    return `${day} ${month} ${year}, ${hours}:${minutes}:${seconds}`
}

function sanitizeExamCardTemplate(template: string): string {
    const sanitizedTemplate = template
        // 1️⃣ normalisasi line break dulu
        .replace(/<p>\s*(<strong>)?\s*<br>\s*(<\/strong>)?\s*<\/p>/gi, "\r\n")
        .replace(/<br\s*\/?>/gi, "\r\n")

        // 2️⃣ bold → WA format
        .replace(/<\/?strong>/gi, "*")

        // 3️⃣ p tag jadi paragraf
        .replace(/<p>([\s\S]*?)<\/p>/gi, (_: string, content: string) => {
            const clean = content.replace(/&nbsp;/gi, " ").trim()
            return clean ? clean + "\r\n" : ""
        })

        // 4️⃣ hapus tag HTML lain
        .replace(/<\/?[^>]+>/g, "")

        // 5️⃣ BERSIHKAN &nbsp; TERAKHIR
        .replace(/&nbsp;/gi, " ")

        // 6️⃣ rapikan spasi & newline
        .replace(/[ \t]+/g, " ")
        .replace(/\n{3,}/g, "\n\n")
        .trim()

    return sanitizedTemplate;
}

export {
    validatePhoneNumber,
    validatePhoneNumberSanitazed,
    generatePagination,
    generateOrderBy,
    generateTotalPage,
    generateRandomPassword,
    generateRandomPasswordNumber,
    formatDateTime,
    sanitizeExamCardTemplate
}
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

    throw new HttpError('Phone number not valid!', 400)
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

function parseStringListFilter(
    value?: string | null,
    fieldName?: string
) {
    if (!value || !fieldName) return undefined;

    const arr = value
        .split(",")
        .map(v => v.trim())
        .filter(Boolean);

    if (arr.length === 0) return undefined;

    return { [fieldName]: { in: arr } };
}

/**
 * Membuat filter untuk enum field di table utama
 */
function parseEnumFieldFilter<T extends object>(
    value?: string | null,
    enumType?: T,
    fieldName?: string
) {
    if (!value || !enumType || !fieldName) return undefined;

    const arr = value
        .split(",")
        .map(v => v.trim().toUpperCase())
        .filter(v => enumType[v as keyof T]);

    if (arr.length === 0) return undefined;

    return { [fieldName]: { in: arr } };
}

/**
 * Membuat filter untuk string field di relation table
 * Contoh: parent.city, school.name
 */
function parseStringRelationFilter(
    value?: string | null,
    relationName?: string,
    fieldName?: string
) {
    if (!value || !relationName || !fieldName) return undefined;

    const arr = value
        .split(",")
        .map(v => v.trim())
        .filter(Boolean);

    if (arr.length === 0) return undefined;

    return {
        [relationName]: {
            [fieldName]: { in: arr }
        }
    };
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

function detectFileType(base64: string): string | null {
    // hapus prefix "data:...;base64,"
    const cleaned = base64.replace(/^data:.*;base64,/, "");

    // ambil 20 byte pertama
    const binary = Buffer.from(cleaned, "base64").subarray(0, 20);

    const hex = binary.toString("hex").toUpperCase();

    if (binary.slice(0, 4).toString() === "%PDF") {
        return "PDF";
    } else if (hex.startsWith("89504E47")) {
        return "PNG";
    } else if (hex.startsWith("FFD8FF")) {
        return "JPEG";
    } else if (hex.startsWith("47494638")) {
        return "GIF";
    } else {
        return null; // tidak dikenali
    }
}

function normalizePhoneNumber(phoneNumber: string): string {
    let clean = phoneNumber.replace(/\D/g, ""); // buang semua non-digit

    if (clean.startsWith("62")) {
        clean = clean.slice(2); // buang 62
    } else if (clean.startsWith("0")) {
        clean = clean.slice(1); // buang 0
    }

    return clean;
}

function generateInvoiceNumber(studentName: string, date: Date = new Date()): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    const datePart = `${year}${month}${day}`;

    const initials = studentName
        .split(" ")
        .map(word => word.charAt(0).toUpperCase())
        .join("");

    const randomNumber = Math.floor(100000 + Math.random() * 900000);

    return `${datePart}-${initials}-${randomNumber}`;
}

function generateTrxId(prefix: string, nisn: string): string {
    const uniqueNumber = Math.floor(1000 + Math.random() * 9000);

    return `${prefix}-${nisn}-${uniqueNumber}`;
}

function getJakartaISODate(date: Date = new Date()): string {
  return new Intl.DateTimeFormat('sv-SE', {
    timeZone: 'Asia/Jakarta',
    hour12: false,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  })
    .format(date)
    .replace(' ', 'T') + '+07:00';
}

export {
    validatePhoneNumber,
    generatePagination,
    generateOrderBy,
    generateTotalPage,
    parseStringListFilter,
    parseEnumFieldFilter,
    parseStringRelationFilter,
    generateRandomPassword,
    detectFileType,
    normalizePhoneNumber,
    generateInvoiceNumber,
    generateTrxId,
    getJakartaISODate
}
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

function generateOrderBy(sort: string | null | undefined, default_field?: string): any {
    if (sort) {
        const splitted = sort.split(':')

        return {
            [splitted[0]]: splitted[1]
        }
    }

    const defaultField = default_field || 'created_at'

    return {
        [defaultField]: 'desc'
    }
}

function generateTotalPage(total_count: number, limit: number): number {
    return Math.ceil(total_count / limit)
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

function parseEnumFilter<T extends object>(
    value?: string,
    enumType?: T,
    fieldName?: string
) {
    if (!value || !enumType || !fieldName) return undefined;

    const arr = value
        .split(",")
        .map((el) => el.toUpperCase())
        .filter((el) => enumType[el as keyof T]); // hanya ambil yang valid

    if (arr.length === 0) return undefined;

    return { [fieldName]: { in: arr } };
}

function htmlToText(template: string): string {
    if (!template) return "";

    let result = template
        // ganti <p><br></p> atau variasinya menjadi baris kosong
        .replace(/<p>\s*(<strong>)?\s*<br>\s*(<\/strong>)?\s*<\/p>/gi, "\r\n")

        // ganti <br> menjadi newline
        .replace(/<br\s*\/?>/gi, "\r\n")

        // ubah <strong> menjadi tanda *bold*
        .replace(/<\/?strong>/gi, "*")

        // proses isi <p>...</p>
        .replace(/<p>([\s\S]*?)<\/p>/gi, (_match: string, content: string) => {
            const clean = content.trim();
            return clean ? clean + "\r\n" : "";
        })

        // hapus semua tag HTML tersisa
        .replace(/<\/?[^>]+>/g, "")

        // trim start & end
        .trim();

    return result;
}

export {
    validatePhoneNumber,
    generatePagination,
    generateOrderBy,
    generateTotalPage,
    generateRandomPassword,
    parseEnumFilter,
    htmlToText
}
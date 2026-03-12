import {
    validatePhoneNumberLength,
    isValidPhoneNumber,
    parsePhoneNumberFromString,
    PhoneNumber,
} from 'libphonenumber-js'
import HttpError from './error-handler.utils'
import { StudentRegisterStatus, StudentRegistrationHistory } from '../generated/client'
import moment from 'moment'
import { NullishString, OptionalString } from '../types/app.types'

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

function generateOrderBy(sort: string | null | undefined, default_field?: string, default_order?: string): any {
    if (sort) {
        const sortItems = sort.split(',');

        const orderBy = sortItems.map((item) => {
            const [fieldPath, direction] = item.split(':');
            const dirs = (direction || 'asc').toLowerCase();

            if (fieldPath.includes('.')) {
                const parts = fieldPath.split('.');

                const nested = parts.reduceRight<string | Record<string, any>>(
                    (acc, curr) => ({ [curr]: acc }),
                    dirs
                );

                return nested;
            }

            return { [fieldPath.trim()]: dirs };
        });

        return orderBy;
    }

    const dirs = (default_order || 'desc').toLowerCase();
    const field = default_field ?? 'created_at';

    if (field.includes('.')) {
        const parts = field.split('.');

        const nested = parts.reduceRight<string | Record<string, any>>(
            (acc, curr) => ({ [curr]: acc }),
            dirs
        );

        return [nested];
    }

    return [{ [field]: dirs }];
}

function generateOrderByRelation(sort: string | null | undefined, default_field?: string, default_order?: string): any {
    if (sort) {
        const splitted = sort.split(':')

        return {
            [splitted[0]]: splitted[1]
        }
    }

    const defaultField = default_field || 'created_at'
    const defaultOrder = default_order || 'desc';

    return {
        [defaultField]: defaultOrder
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

function generateRegistrationHistory(action: StudentRegisterStatus | undefined): any {
    const mapHistory = {
        [StudentRegisterStatus.REGISTER]: "Pendaftaran Santri",
        [StudentRegisterStatus.WAITING_PAYMENT]: "Menunggu pembayaran",
        [StudentRegisterStatus.WAITING_PAYMENT_VALIDATION]: "Pembayaran dilakukan",
        [StudentRegisterStatus.STUDENT_VALIDATION]: "Pembayaran diterima/divalidasi",
        [StudentRegisterStatus.SUCCESS]: "Pendaftaran Santri berhasil approve",
        [StudentRegisterStatus.CANCELLED]: "Pendaftaran dibatalkan",
    }

    if (!action || !mapHistory[action]) {
        throw new HttpError('Invalid status', 400);
    }

    return mapHistory[action]
}

function strDateToIso(str: NullishString) {
    if (!str) return null

    return moment(str, 'YYYY-MM-DD').toISOString();
}

function formatDate(
    date: string | number | Date,
    weekday: boolean = false
): string {

    const options: Intl.DateTimeFormatOptions = {
        year: "numeric",
        month: "long",
        day: "numeric",
    };

    if (weekday) {
        options.weekday = "long";
    }

    return new Date(date).toLocaleDateString("id-ID", options);
};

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
 * Membuat filter untuk enum field di relation table
 * Contoh: parent.education, parent.job
 */
function parseEnumRelationFilter<T extends object>(
    value?: string | null,
    enumType?: T,
    relationName?: string,
    fieldName?: string
) {
    if (!value || !enumType || !relationName || !fieldName) return undefined;

    const arr = value
        .split(",")
        .map(v => v.toUpperCase())
        .filter(v => enumType[v as keyof T]);

    if (arr.length === 0) return undefined;

    return {
        [relationName]: {
            [fieldName]: { in: arr }
        }
    };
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

function htmlToText(template: string): string {
    if (!template) return "";

    let result = template
        // replace paragraph with only <br> inside
        .replace(/<p>\s*(<strong>)?\s*<br>\s*(<\/strong>)?\s*<\/p>/gi, "\r\n")

        // replace <br> with newline
        .replace(/<br\s*\/?>/gi, "\r\n")

        // convert <strong> to *
        .replace(/<\/?strong>/gi, "*")

        // process <p>content</p>
        .replace(/<p>([\s\S]*?)<\/p>/gi, (_match: string, content: string) => {
            const clean = content.trim();
            return clean ? clean + "\r\n" : "";
        })

        // remove remaining HTML tags
        .replace(/<\/?[^>]+>/g, "")

        // decode HTML entities (&nbsp;, &amp;, etc.)
        .replace(/&nbsp;/gi, " ")
        .replace(/&amp;/gi, "&")
        .replace(/&quot;/gi, '"')
        .replace(/&#39;/gi, "'")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        // remove unknown or leftover entities
        .replace(/&[^;\s]+;/g, " ")

        .trim();

    return result;
}

function buildDateFilter(filterType: 'daily' | 'weekly' | 'monthly' | 'all') {
    const now = new Date();

    const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 0, 0, 0);
    const endOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate(), 23, 59, 59);

    switch (filterType) {

        case 'daily': {
            const gte = startOfDay(now);
            const lte = endOfDay(now);
            return { gte, lte };
        }

        case 'weekly': {
            const gte = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
            const lte = now;
            return { gte: startOfDay(gte), lte: endOfDay(lte) };
        }

        case 'monthly': {
            const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
            const gte = startOfDay(firstDay);

            const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0);
            const lte = endOfDay(lastDay);

            return { gte, lte };
        }

        case 'all':
        default:
            return undefined;
    }
}

function groupByWeek(dates: string[]): Record<string, string> {
    if (dates.length === 0) return {};

    const parsed: Date[] = dates
        .map(d => new Date(d))
        .sort((a, b) => a.getTime() - b.getTime());

    const groups: Record<string, string[]> = {};

    const first = new Date(parsed[0]);
    const firstDay = first.getDay();
    const diffToMonday = firstDay === 0 ? -6 : 1 - firstDay;

    const firstMonday = new Date(first);
    firstMonday.setDate(first.getDate() + diffToMonday);

    parsed.forEach(date => {
        const diffDays = Math.floor(
            (date.getTime() - firstMonday.getTime()) / (1000 * 60 * 60 * 24)
        );
        const weekNumber = Math.floor(diffDays / 7) + 1;

        const key = `Minggu ke-${weekNumber}`;

        if (!groups[key]) groups[key] = [];
        groups[key].push(date.toISOString().split("T")[0]);
    });

    const result: Record<string, string> = {};

    Object.keys(groups).forEach(key => {
        const sorted = groups[key].sort();
        result[key] = `${sorted[0]} s/d ${sorted[sorted.length - 1]}`;
    });

    return result;
};

function groupByMonth(dates: string[]): Record<string, string> {
    if (dates.length === 0) return {};

    const monthNames: string[] = [
        "Januari", "Februari", "Maret", "April", "Mei", "Juni",
        "Juli", "Agustus", "September", "Oktober", "November", "Desember"
    ];

    const parsed: Date[] = dates
        .map(d => new Date(d))
        .filter(d => !isNaN(d.getTime()))
        .sort((a, b) => a.getTime() - b.getTime());

    const groups: Record<string, string[]> = {};

    parsed.forEach(date => {
        const key = `${monthNames[date.getMonth()]} ${date.getFullYear()}`;

        if (!groups[key]) groups[key] = [];
        groups[key].push(date.toISOString().split("T")[0]);
    });

    const result: Record<string, string> = {};

    Object.keys(groups).forEach(key => {
        const sorted = groups[key].sort();
        result[key] = `${sorted[0]} s/d ${sorted[sorted.length - 1]}`;
    });

    return result;
}

function normalizeSchoolName(text: string): string {
    return text
        .replace(/\s*\([^)]*\)/g, '')
        .replace(/\s*\/.*$/, '')
        .trim();
}


function generateRegistrationNumber(code: string): string {
    let [prefix, numberPart] = code.split("-");

    // 🔥 RULE: jika prefix >= 3 huruf → ambil 2 huruf terakhir
    if (prefix.length >= 3) {
        prefix = prefix.slice(-2);
    }

    // convert huruf ke angka alfabet
    const prefixNumber = prefix
        .toUpperCase()
        .split("")
        .map(char => {
            const n = char.charCodeAt(0) - 64; // A=1 ... Z=26
            return n < 10 ? `0${n}` : `${n}`;
        })
        .join("");

    const numericPart = numberPart.replace(/\D/g, "");

    return prefixNumber + numericPart;
}

export {
    validatePhoneNumber,
    generatePagination,
    generateOrderBy,
    generateOrderByRelation,
    generateTotalPage,
    generateRandomPassword,
    generateRegistrationHistory,
    strDateToIso,
    formatDate,
    detectFileType,
    parseEnumFieldFilter,
    parseEnumRelationFilter,
    parseStringListFilter,
    parseStringRelationFilter,
    htmlToText,
    buildDateFilter,
    groupByWeek,
    groupByMonth,
    normalizeSchoolName,
    generateRegistrationNumber
}
import HttpError from './error-handler.utils'

function generatePagination(page: number | null | undefined, limit: number | null | undefined) {
    const iPage = page || 1
    const iLimit = limit || 10

    const skip = (iPage * iLimit) - iLimit

    return {
        page: iPage,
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
        id: 'asc'
    }
}

function generateOrderByWithDefault(sort: string | null | undefined, default_field?: string): any {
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

function formatPhoneNumber(phoneNumber: string): string {
    // Hilangkan spasi dan karakter non-digit kecuali +
    let cleaned: string = phoneNumber.replace(/[^\d+]/g, '');

    if (cleaned.startsWith('0')) {
        // 08xxxx → +628xxxx
        cleaned = '+62' + cleaned.slice(1);
    } else if (cleaned.startsWith('62') && !cleaned.startsWith('+62')) {
        // 628xxxx → +628xxxx
        cleaned = '+' + cleaned;
    } else if (!cleaned.startsWith('+62')) {
        // fallback: kalau gak ada prefix yg bener, tambahin +62
        cleaned = '+62' + cleaned;
    }

    return cleaned;
};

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

export {
    generatePagination,
    generateOrderBy,
    generateOrderByWithDefault,
    generateTotalPage,
    formatPhoneNumber,
    parseEnumFieldFilter,
    parseEnumRelationFilter
}
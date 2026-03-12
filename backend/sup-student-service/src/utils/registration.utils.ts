import { ParentIncomeRanges, Occupations } from "../generated/client"

function normalizeName(text: string): string {
    return text
        .toLowerCase()
        .replace(/\s*\([^)]*\)/g, '') // hapus isi kurung
        .replace(/\s+/g, ' ')
        .trim();
}

function normalizePathName(text: string): string {
    return text
        .toLowerCase()
        .replace(/\s*\([^)]*\)/g, '') // hapus kurung
        .replace(/\s*\/.*$/, '')      // hapus setelah "/"
        .replace(/madrasah|tsanawiyah|aliyah|smp|sma/gi, '') // hapus jenjang
        .replace(/\s{2,}/g, ' ')
        .trim();
}

function findRegistrationPath(
    paths: any[],
    schoolId: string,
    inputName: string
) {
    const keyword = normalizePathName(inputName);

    return paths.find((path) => {
        if (path.school_id !== schoolId) return false;

        const pathName = normalizePathName(path.name);

        return pathName.includes(keyword) || keyword.includes(pathName);
    });
}

function getCellTextRegPath(row: any, col: number): string | null {
    const value = row.getCell(col)?.text;
    return value && value.trim() !== '' ? value.trim() : null;
}

function safeFormatDateYMD(value: any): string | null {
    if (!value) return null;

    // 1️⃣ Jika sudah Date object
    if (value instanceof Date) {
        return value.toISOString().slice(0, 10);
    }

    // 2️⃣ Jika string format DD/MM/YYYY
    if (typeof value === 'string' && /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(value)) {
        const [day, month, year] = value.split('/');
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    // 3️⃣ Jika string Date (Fri Sep 27 2013 ...)
    const parsed = new Date(value);
    if (!isNaN(parsed.getTime())) {
        return parsed.toISOString().slice(0, 10);
    }

    return null;
}

function findRegionIdByName(items: { id: string; name: string }[], name: string): string | null {
    const keyword = normalizeName(name);

    const found = items.find(item =>
        normalizeName(item.name) === keyword
    );

    return found ? found.id : null;
}

function excelSerialDateToYMD(value: any): string | null {
    if (!value) return null;

    // 1️⃣ Jika sudah Date object
    if (value instanceof Date) {
        return value.toISOString().slice(0, 10);
    }

    // 2️⃣ Jika serial number Excel
    if (typeof value === 'number') {
        const excelEpoch = new Date(Date.UTC(1899, 11, 30));
        const date = new Date(excelEpoch.getTime() + value * 86400000);
        return date.toISOString().slice(0, 10);
    }

    // 3️⃣ Jika string DD/MM/YYYY
    if (typeof value === 'string' && /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(value)) {
        const [day, month, year] = value.split('/');
        return `${year}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
    }

    return null;
}

function normalizeReligion(
    value?: string
): "ISLAM" | "BUDDHA" | "HINDU" | "KATOLIK" | "KONGHUCU" | "PROTESTAN" {
    const v = value?.trim().toUpperCase();

    switch (v) {
        case "BUDDHA":
        case "HINDU":
        case "KATOLIK":
        case "KONGHUCU":
        case "PROTESTAN":
            return v;
        default:
            return "ISLAM"; // fallback aman
    }
}

function normalizeIncome(
    value?: string
): keyof typeof ParentIncomeRanges {
    const v = value?.trim();

    if (!v) return 'BELOW_500K';

    if (v.includes('<')) return 'BELOW_500K';
    if (v.includes('500.000') && v.includes('1.000.000')) return 'BETWEEN_500K_1M';
    if (v.includes('1.000.001')) return 'BETWEEN_1M_2M';
    if (v.includes('2.000.001')) return 'BETWEEN_2M_3M';
    if (v.includes('3.000.001')) return 'BETWEEN_3M_5M';
    if (v.includes('>')) return 'ABOVE_5M';

    return 'BELOW_500K';
}

function normalizeOccupation(
    value?: string
): keyof typeof Occupations {
    const v = value?.trim().toUpperCase();

    if (!v) return 'LAINNYA';

    if (v.includes('GURU')) return 'GURU';
    if (v.includes('DOKTER')) return 'DOKTER';
    if (v.includes('PETANI')) return 'PETANI';
    if (v.includes('NELAYAN')) return 'NELAYAN';
    if (v.includes('PETERNAK')) return 'PETERNAK';
    if (v.includes('PNS')) return 'PNS';
    if (v.includes('SWASTA')) return 'PEGAWAI_SWASTA';
    if (v.includes('PEDAGANG')) return 'PEDAGANG';
    if (v.includes('BURUH')) return 'BURUH_PABRIK';
    if (v.includes('TNI')) return 'TNI';
    if (v.includes('POLRI')) return 'POLRI';
    if (v.includes('PARUH')) return 'PARUH_WAKTU';
    if (v.includes('IBU')) return 'IBU_RUMAH_TANGGA';
    if (v.includes('ALMARHUM')) return 'ALMARHUM';

    return 'LAINNYA';
}

function normalizeEducation(
    value?: string
):
    | 'TIDAK_SEKOLAH'
    | 'SD'
    | 'SMP'
    | 'SMA'
    | 'D1'
    | 'D2'
    | 'D3'
    | 'D4'
    | 'S1'
    | 'S2'
    | 'S3' {

    const v = value?.trim().toUpperCase();

    if (!v || v === '-' || v.includes('TIDAK')) return 'TIDAK_SEKOLAH';

    if (v.includes('SD')) return 'SD';
    if (v.includes('SMP')) return 'SMP';
    if (v.includes('SMA') || v.includes('SMK')) return 'SMA';
    if (v === 'D1') return 'D1';
    if (v === 'D2') return 'D2';
    if (v === 'D3') return 'D3';
    if (v === 'D4') return 'D4';
    if (v === 'S1') return 'S1';
    if (v === 'S2') return 'S2';
    if (v === 'S3') return 'S3';

    return 'TIDAK_SEKOLAH';
}

function nameToEmail(
    name?: string,
    domain = 'example.co.id'
): string {
    if (!name) return `unknown.${Date.now()}@${domain}`;

    const normalized = name
        .toLowerCase()
        .trim()
        // hapus gelar umum
        .replace(/\b(h\.?|hj\.?|dr\.?|drs\.?|prof\.?)\b/g, '')
        // spasi & underscore → titik
        .replace(/[\s_]+/g, '.')
        // hapus selain huruf, angka, titik
        .replace(/[^a-z0-9.]/g, '')
        // hapus koma
        .replace(/,/g, '')
        // rapikan titik ganda
        .replace(/\.{2,}/g, '.')
        // hapus titik di awal & akhir
        .replace(/^\.+|\.+$/g, '');

    return `${normalized || 'unknown'}@${domain}`;
}

export {
    normalizePathName,
    findRegistrationPath,
    getCellTextRegPath,
    safeFormatDateYMD,
    findRegionIdByName,
    excelSerialDateToYMD,
    normalizeReligion,
    normalizeIncome,
    normalizeOccupation,
    normalizeEducation,
    nameToEmail
}
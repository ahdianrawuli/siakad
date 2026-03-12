import { StudentStatus, Gender, StudentRegisterStatus, Education, ParentIncomeRanges, Occupations } from "../generated/client"
import apiClient from "./api-client.utils"

const commonStatuses = {
    0: 'NOT ACTIVE',
    1: 'ACTIVE',
}

export const studentGender: Record<Gender, string> = {
    [Gender.LAKI_LAKI]: "Laki-laki",
    [Gender.PEREMPUAN]: "Perempuan",
};

export const registerStatus: Record<StudentRegisterStatus, string> = {
    [StudentRegisterStatus.REGISTER]: 'Register',
    [StudentRegisterStatus.WAITING_PAYMENT]: 'Menunggu Pembayaran',
    [StudentRegisterStatus.WAITING_PAYMENT_VALIDATION]: 'Menunggu Validasi Pembayaran',
    [StudentRegisterStatus.STUDENT_VALIDATION]: 'Validasi Santri',
    [StudentRegisterStatus.SUCCESS]: 'Sukses',
    [StudentRegisterStatus.CANCELLED]: 'Batal',
}

export const parentEducation: Record<Education, string> = {
    [Education.TIDAK_SEKOLAH]: "Tidak Sekolah",
    [Education.SD]: "SD",
    [Education.SMP]: "SMP / Sederajat",
    [Education.SMA]: "SMA / Sederajat",
    [Education.D1]: "D1 (Diploma I)",
    [Education.D2]: "D2 (Diploma II)",
    [Education.D3]: "D3 (Diploma III)",
    [Education.D4]: "D4 (Diploma IV)",
    [Education.S1]: "S1 (Sarjana)",
    [Education.S2]: "S2 (Master)",
    [Education.S3]: "S3 (Doktor)"
}

export const parentIncomeRange: Record<ParentIncomeRanges, string> = {
    [ParentIncomeRanges.BELOW_500K]: '< Rp 500.000',
    [ParentIncomeRanges.BETWEEN_500K_1M]: 'Rp 500.000 – Rp 1.000.000',
    [ParentIncomeRanges.BETWEEN_1M_2M]: 'Rp 1.000.001 – Rp 2.000.000',
    [ParentIncomeRanges.BETWEEN_2M_3M]: 'Rp 2.000.001 – Rp 3.000.000',
    [ParentIncomeRanges.BETWEEN_3M_5M]: 'Rp 3.000.001 – Rp 5.000.000',
    [ParentIncomeRanges.ABOVE_5M]: '> Rp 5.000.000',
}

export const parentOccupation: Record<Occupations, string> = {
    [Occupations.GURU]: 'GURU',
    [Occupations.DOKTER]: 'DOKTER',
    [Occupations.PETANI]: 'PETANI',
    [Occupations.NELAYAN]: 'NELAYAN',
    [Occupations.PETERNAK]: 'PETERNAK',
    [Occupations.PNS]: 'PNS',
    [Occupations.PEGAWAI_SWASTA]: 'PEGAWAI SWASTA',
    [Occupations.PEDAGANG]: 'PEDAGANG',
    [Occupations.BURUH_PABRIK]: 'BURUH PABRIK',
    [Occupations.TNI]: 'TNI',
    [Occupations.POLRI]: 'POLRI',
    [Occupations.PARUH_WAKTU]: 'PARUH WAKTU',
    [Occupations.IBU_RUMAH_TANGGA]: 'IBU RUMAH TANGGA',
    [Occupations.LAINNYA]: 'LAINNYA',
    [Occupations.ALMARHUM]: 'ALMARHUM/ALMARHUMAH',
}

function studentStatuses(value: string): string {
    const statusMap: { [key: string]: string } = StudentStatus

    return statusMap[value];
}

function roleStatuses(value: number): string {
    return _useCommonStatus(value)
}

function _useCommonStatus(value: number): string {
    const statusMap: { [key: number]: string } = commonStatuses

    return statusMap[value];
}

async function _mappingProvince(provinceId: any) {
    if (!provinceId) return null;

    const provinceMap: Record<number, { id: number; name: string }> = {};

    const provinces = await apiClient({
        method: 'GET', url: process.env.MASTER_SERVICE_HOST + `/province/${provinceId}`,
    });

    if (!provinces?.data) {
        return null;
    }

    provinceMap[provinceId] = {
        id: provinces?.data.id,
        name: provinces?.data.name,
    };

    return provinceMap
}

async function _mappingCity(cityId: any) {
    if (!cityId) return null;

    const cityMap: Record<number, { id: number; name: string }> = {};

    const cities = await apiClient({
        method: 'GET',
        url: process.env.MASTER_SERVICE_HOST + `/city/${cityId}`,
    });

    if (!cities?.data) {
        return null;
    }

    cityMap[cityId] = {
        id: cities?.data.id,
        name: cities?.data.name,
    };

    return cityMap
}

async function _mappingDistrict(districtId: any) {
    if (!districtId) return null;

    const districtMap: Record<number, { id: number; name: string }> = {};

    const districts = await apiClient({
        method: 'GET',
        url: process.env.MASTER_SERVICE_HOST + `/district/${districtId}`,
    });

    if (!districts?.data) {
        return null;
    }

    districtMap[districtId] = {
        id: districts?.data.id,
        name: districts?.data.name,
    };

    return districtMap
}

async function _mappingVillage(villageId: any) {
    if (!villageId) return null;

    const villageMap: Record<number, { id: number; name: string }> = {};

    const villages = await apiClient({
        method: 'GET', url: process.env.MASTER_SERVICE_HOST + `/village/${villageId}`,
    });

    if (!villages?.data) {
        return null;
    }

    villageMap[villageId] = {
        id: villages?.data.id,
        name: villages?.data.name,
    };

    return villageMap
}

async function mappingCountRegion(data: any) {
    const result: Record<string, any[]> = {};
    await Promise.all(
        Object.entries(data).map(async ([key, items]) => {
            const type = key.replace('by_', '');
            const mappedItems = await Promise.all(
                Object.entries(items as any[]).map(async ([x, item]) => {
                    let name = '';

                    switch (type) {
                        case 'province':
                            const province = await _mappingProvince(item?.province);
                            name = province?.[item?.province]?.name || '';
                            break;
                        case 'city':
                            const city = await _mappingCity(item?.city);
                            name = city?.[item?.city]?.name || '';
                            break;
                        case 'district':
                            const district = await _mappingDistrict(item?.district);
                            name = district?.[item?.district]?.name || '';
                            break;
                        case 'village':
                            const village = await _mappingVillage(item?.village);
                            name = village?.[item?.village]?.name || '';
                            break;
                    }

                    return { ...item, name };
                })
            );

            result[type] = mappedItems;
        })
    );

    return result;
}

async function mappingRegion(data: any) {
    if (!data) return null;

    const { province, city, district, village } = data;

    const [provinceMap, cityMap, districtMap, villageMap] = await Promise.all([
        _mappingProvince(province),
        _mappingCity(city),
        _mappingDistrict(district),
        _mappingVillage(village),
    ]);

    return {
        ...data,
        province: provinceMap
            ? { id: province, name: provinceMap?.[province]?.name ?? null }
            : province,
        city: cityMap
            ? { id: city, name: cityMap?.[city]?.name ?? null }
            : city,
        district: districtMap
            ? { id: district, name: districtMap?.[district]?.name ?? null }
            : district,
        village: villageMap
            ? { id: village, name: villageMap?.[village]?.name ?? null }
            : village,
    }
}

async function mappingUsers(token_access: string) {
    const usersMap: Record<number, { id: number; name: string }> = {};

    const users = await apiClient({
        method: 'GET', url: process.env.USER_SERVICE_HOST + `/user`,
        params: {
            page: 1,
            limit: 500,
            entity: 'STAFF,GURU'
        },
        headers: {
            Authorization: token_access
        }
    });

    if (!users?.data?.item) {
        return null;
    }

    const usersById = (users?.data?.item ?? []).reduce((acc: Record<string, any>, item: any) => {
        acc[item.id] = {
            name: item.name,
        };
        return acc;
    }, {});

    return usersById
}

async function mappingRgistrationPath(school_id: string) {
    const respRegistrationsPath = await apiClient({
        method: 'GET',
        url: process.env.SCHOOL_SERVICE_HOST + `/school-registration-path/internal/${school_id}`
    });

    if (!respRegistrationsPath?.data) {
        return null;
    }

    const registrationsPath = (respRegistrationsPath?.data ?? []).reduce((acc: Record<string, any>, item: any) => {
        acc[item.id] = {
            name: item.name,
            code: item.code
        };
        return acc;
    }, {});

    return registrationsPath
}

async function _mappingStudentRegion(student: any) {
    if (!student) return null;

    const studentWithRegion = await mappingRegion(student);

    const guardians = await Promise.all(
        (student.guardians || []).map(async (guardian: any) => {
            return {
                ...guardian,
                parent: await mappingRegion(guardian.parent),
            };
        })
    );

    return {
        ...studentWithRegion,
        guardians,
    };
}

function top10WithOthers(data: any, limit = 10) {
    const mapped = Object.keys(data).map((key: any) => {
        const item = data[key];
        const LAKI_LAKI = item?.LAKI_LAKI ?? 0;
        const PEREMPUAN = item?.PEREMPUAN ?? 0;

        return {
            id: key,
            name: item.name,
            LAKI_LAKI,
            PEREMPUAN,
            total: LAKI_LAKI + PEREMPUAN,
        };
    });

    // 🔢 total keseluruhan (sebelum dipotong top 10)
    const grandTotal = mapped.reduce(
        (acc, cur) => {
            acc.LAKI_LAKI += cur.LAKI_LAKI;
            acc.PEREMPUAN += cur.PEREMPUAN;
            acc.total += cur.total;
            return acc;
        },
        { LAKI_LAKI: 0, PEREMPUAN: 0, total: 0 }
    );

    // urutkan
    mapped.sort((a, b) => b.total - a.total);

    const result = mapped.slice(0, limit);
    const rest = mapped.slice(limit);

    // gabungkan sisanya jadi LAIN-LAIN
    if (rest.length) {
        const others = rest.reduce(
            (acc, cur) => {
                acc.LAKI_LAKI += cur.LAKI_LAKI;
                acc.PEREMPUAN += cur.PEREMPUAN;
                acc.total += cur.total;
                return acc;
            },
            {
                id: 'others',
                name: "LAIN-LAIN",
                LAKI_LAKI: 0,
                PEREMPUAN: 0,
                total: 0,
            }
        );

        if (others.total > 0) result.push(others);
    }

    return {
        data: result,
        total: grandTotal,
    };
}

function mapStorageUrl(file?: string | null, type?: string | "PHOTO"): string | null {
    if (!file) return null

    if (file.startsWith('http://') || file.startsWith('https://')) {
        const newFile = file.split('/').slice(-1)?.[0];
        return `${process.env.GC_URL}/${process.env.GC_BUCKET_NAME}/${process.env.GC_BUCKET_FOLDER}/${type}/${newFile}`
    }

    return `${process.env.GC_URL}/${process.env.GC_BUCKET_NAME}/${process.env.GC_BUCKET_FOLDER}/${type}/${file}`
}

function mapDocuments(
    documents?: { url?: string | null, type?: string }[] | null
) {
    if (!documents || documents.length === 0) return []

    return documents.map(doc => ({
        ...doc,
        url: mapStorageUrl(doc.url, doc?.type)
    }))
}

function mapStudentStorage(student: any) {
    if (!student) return student

    return {
        ...student,
        photo: mapStorageUrl(student.photo, 'PHOTO'),
        registrations: student.registrations
            ? {
                ...student.registrations,
                admission_exam_card: mapStorageUrl(
                    student.registrations?.admission_exam_card,
                    'exam-card'
                ),
                document: mapDocuments(student.registrations?.document),
            }
            : student.registrations,
    }
}

export {
    studentStatuses,
    roleStatuses,
    mappingRegion,
    mappingUsers,
    mappingRgistrationPath,
    mappingCountRegion,
    _mappingProvince,
    _mappingCity,
    _mappingDistrict,
    _mappingVillage,
    _mappingStudentRegion,
    top10WithOthers,
    mapStorageUrl,
    mapDocuments,
    mapStudentStorage
}
import HttpError from "../utils/error-handler.utils"

import {
    getSchoolDetail
} from './api-client/school.client'

import {
    findStudentRegistrationsWithCondition,
} from '../models/student_registration.model'

import {
    StudentWhereInput,
    StudentRegistrationWhereInput
} from '../types/prisma.types'

import {
    mappingRegion,
    mappingRgistrationPath,
    top10WithOthers
} from "../utils/mapping.utils"

import {
    parseStringListFilter,
    parseStringRelationFilter,
    buildDateFilter,
} from '../utils/general.utils'

async function _getStudentRegistrationByRegistrationPathAndGender(
    school_id: string,
    filter: 'daily' | 'weekly' | 'monthly' | 'all' = 'all',
    dateRanges: any
) {
    let createdAtFilter = undefined;

    let date_range = dateRanges.split(' s/d ')

    if (Array.isArray(date_range) && date_range.length === 2) {
        const start = new Date(date_range[0]);
        start.setHours(0, 0, 0, 0);

        const end = new Date(date_range[1]);
        end.setHours(23, 59, 59, 999);

        createdAtFilter = {
            gte: start,
            lte: end
        };
    } else {
        // 2. Jika tidak ada date_range → gunakan preset filter
        createdAtFilter = buildDateFilter(filter);
    }

    // 3. Query
    const data = await findStudentRegistrationsWithCondition(
        { school_id },
        {
            student: { select: { gender: true } }
        },
        createdAtFilter
    );

    // 4. Mapping registration path
    const registrationPathMap = await mappingRgistrationPath(school_id);

    const summary: Record<string, Record<string, number>> = {};

    for (const item of data) {
        const path = item.registration_path;
        const gender = item.student.gender;

        summary[path] ??= {};
        summary[path][gender] = (summary[path][gender] ?? 0) + 1;
    }

    // 5. Output lengkap
    return Object.keys(registrationPathMap).map(pathKey => ({
        path: registrationPathMap[pathKey],
        data: summary[pathKey] ?? {}
    }));
}

async function registrationPath(payload: any, school_id: string): Promise<any> {
    return _getStudentRegistrationByRegistrationPathAndGender(
        school_id,
        payload?.filter ?? 'daily',
        payload?.filterDateRanges ?? []
    );
}


async function byRegionGender(payload: any, params: any): Promise<any> {
    const {
        province,
        city,
        district,
        village,
    } = payload;

    const school = await getSchoolDetail(params.school_id);

    if (!school?.data) {
        throw new HttpError("Sekolah tidak ditemukan!", 404);
    }

    const school_detail = school.data;

    let queryStudent: StudentWhereInput = {};
    const provinceFilter = parseStringListFilter(province, "province");
    if (provinceFilter) {
        queryStudent = { ...queryStudent, ...provinceFilter };
    }

    const cityFilter = parseStringListFilter(city, "city");
    if (cityFilter) {
        queryStudent = { ...queryStudent, ...cityFilter };
    }

    const districtFilter = parseStringListFilter(district, "district");
    if (districtFilter) {
        queryStudent = { ...queryStudent, ...districtFilter };
    }

    const where: StudentRegistrationWhereInput = {
        school_id: school_detail?.id,
        ...(Object.keys(queryStudent).length > 0 && {
            student: queryStudent
        })
    };

    const registrations = await findStudentRegistrationsWithCondition(
        where,
        {
            student: {
                select: {
                    id: true,
                    gender: true,
                    province: true,
                    city: true,
                    district: true,
                    village: true,
                }
            }
        },
    );

    const mappingRegistrations = await Promise.all(
        (registrations || []).map(async (registration: any) => {
            const studentWithRegion = await mappingRegion(registration?.student);

            return {
                ...registration,
                student: studentWithRegion,
            };
        })
    );

    const summaryProvince: Record<string, Record<string, number>> = {};
    const summaryCity: Record<string, Record<string, number>> = {};
    const summaryDistrict: Record<string, Record<string, number>> = {};
    const summaryVillage: Record<string, Record<string, number>> = {};
    for (const registration of mappingRegistrations) {
        const province = registration.student?.province?.id || '0';
        const city = registration.student?.city?.id || '0';
        const district = registration.student?.district?.id || '0';
        const village = registration.student?.village?.id || '0';
        const gender = registration.student?.gender || 'Unknown';

        summaryProvince[province] ??= {};
        summaryProvince[province]['name'] = registration.student?.province?.name || 'Unknown';
        summaryProvince[province][gender] = (summaryProvince[province][gender] ?? 0) + 1;

        summaryCity[city] ??= {};
        summaryCity[city]['name'] = registration.student?.city?.name || 'Unknown';
        summaryCity[city][gender] = (summaryCity[city][gender] ?? 0) + 1;

        summaryDistrict[district] ??= {};
        summaryDistrict[district]['name'] = registration.student?.district?.name || 'Unknown';
        summaryDistrict[district][gender] = (summaryDistrict[district][gender] ?? 0) + 1;

        summaryVillage[village] ??= {};
        summaryVillage[village]['name'] = registration.student?.village?.name || 'Unknown';
        summaryVillage[village][gender] = (summaryVillage[village][gender] ?? 0) + 1;
    }

    const summaryProvinceMapped = top10WithOthers(summaryProvince, 10);
    const summaryCityMapped = top10WithOthers(summaryCity, 10);
    const summaryDistrictMapped = top10WithOthers(summaryDistrict, 10);
    const summaryVillageMapped = top10WithOthers(summaryVillage, 10);

    const result = {
        province: summaryProvinceMapped,
        city: summaryCityMapped,
        district: summaryDistrictMapped,
        village: summaryVillageMapped,
    };

    return result;
}

const reportService = {
    summary: {
        registration_path: registrationPath,
    },
    byRegionGender,
};

export default reportService;
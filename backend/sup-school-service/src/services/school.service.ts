import { CreateSchema, GetListSchema, UpdateSchema } from "../validations/school.schema"

import { createSchool, deleteSchoolModel, findFoundationById, findSchool, findSchoolsWithCondition, updateSchool } from "../models/school.model"
import { findPpdb } from "../models/ppdb.model"
import { generateOrderBy, generatePagination, generateTotalPage, validatePhoneNumber } from "../utils/general.utils"
import { getActivePpdbPeriod } from "../utils/ppdb.utils"
import { SchoolUncheckedUpdateInput, SchoolWhereInput } from "../types/prisma.types"
import HttpError from "../utils/error-handler.utils"
import { CreateUserPayload, NullishString } from "../types/app.types"
import apiClient from "../utils/api-client.utils"
import moment from "moment"
import { SchoolLevel } from "../generated/client"
import { getStudentCountBySchool } from "./api-client/student.client"
import { countStaffByCondition } from "../models/staff.model"
import { countTeacherByCondition } from "../models/teacher.model"
import { countClassByCondition } from "../models/class.model"

import ppdbService from "./ppdb.service"

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: SchoolWhereInput = {
        ...(search && {
            school_name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
    };

    let [count, schools] = await findSchoolsWithCondition(where, qSort, pagination)

    const items = (schools || []).map((school) => ({
        ...school,
        created_by: school.created_by,
    }));

    return {
        item: items,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function getSchoolDetail(id: string): Promise<any> {
    const selectedSchool = await findSchool({
        id
    }, {
        foundation: {
            select: {
                name: true,
                status: true,
                address: true,
                email: true,
                phone_primary: true,
                phone_secondary: true,
                contact_name: true,
            }
        },
    });

    if (!selectedSchool) {
        throw new HttpError('School not found', 400)
    }

    const activeAcademicYear = selectedSchool?.school_config?.active_ppdb_academic_year
    const ppdbInfo = await findPpdb({
        school_id: selectedSchool?.id,
        academic_year: activeAcademicYear.trim()
    })

    const periods = ppdbInfo?.periods ?? []
    let roundInfo = getActivePpdbPeriod(periods)

    return {
        ...selectedSchool,
        ppdb: {
            ...ppdbInfo,
            in_period: roundInfo
        }
    }
}

async function findById(school_id: string): Promise<any> {
    return findSchool({
        id: school_id
    }, {
        foundation: {
            select: {
                id: true,
                name: true,
            }
        }
    })
}

async function findByName(school_name: string): Promise<any> {
    const school = await findSchool(
        {
            school_name: {
                contains: school_name,
                mode: 'insensitive',
            },
        },
        {
            foundation: {
                select: {
                    id: true,
                    name: true,
                },
            },
            school_registration_path: true
        }
    );

    let ppdb = {}
    if (school) {
        ppdb = await ppdbService.getPpdbBySchoolId(school?.id)
    }

    return {
        school: school,
        ppdb: ppdb
    }
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        npsn,
    } = payload

    const findDuplicate = await _validateDuplicateSchool(npsn);

    if (findDuplicate) {
        throw new HttpError('NPSN has been registered on system!', 400)
    }

    const schoolFacility = await createSchool({
        ...payload,
        created_at: moment().toISOString(),
        created_by: user_id,
    })

    if (!schoolFacility) {
        throw new HttpError('Something went wrong!', 500)
    }

    return schoolFacility
}

async function update(payload: UpdateSchema, id: string, user_data: any): Promise<any> {
    const {
        npsn,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    const selectedSchool = await findSchool({
        id: id
    });

    if (!selectedSchool) {
        throw new HttpError('Selected data not found', 400)
    }

    let updateData: SchoolUncheckedUpdateInput = {};
    if (npsn) {
        const findOrder = await _validateDuplicateSchool(npsn, id)

        if (findOrder) {
            throw new HttpError('NPSN has been registered on system!', 400)
        }

        updateData.npsn = npsn
    }

    return updateSchool({
        ...payload,
        updated_at: moment().toISOString(),
        updated_by: user_id,
    }, {
        id
    })
}

async function deleteSchool(id: string, user_id: string): Promise<any> {
    const selectedSchool = await findSchool({
        id: id
    });

    if (!selectedSchool) {
        throw new HttpError('School not found', 400)
    }

    return deleteSchoolModel(id)
}

async function getListFoundationSchools(params: GetListSchema, foundation_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const foundation = await findFoundationById(foundation_id)
    if (!foundation) {
        throw new HttpError("Invalid selected foundation!", 400)
    }

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: SchoolWhereInput = {
        foundation_id,
        ...(search && {
            school_name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
    };

    let [count, schools] = await findSchoolsWithCondition(where, qSort, pagination)

    const items = (schools || []).map((school) => ({
        ...school,
        created_by: school.created_by,
    }));

    return {
        item: items,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function schoolSummary(school_id: string): Promise<any> {
    const [
        students,
        teachers,
        staffs,
        classes
    ] = await Promise.all([
        _getTotalStudentBySchoolId(school_id),
        _getTotalTeacherBySchoolId(school_id),
        _getTotalStaffBySchoolId(school_id),
        _getTotalClassBySchoolId(school_id),
    ])

    return {
        student_count: students || 0,
        teacher_count: teachers || 0,
        staff_count: staffs || 0,
        class_count: classes || 0,
    }
}

async function _getTotalStudentBySchoolId(school_id: string): Promise<any> {
    return getStudentCountBySchool(school_id)
}

async function _getTotalStaffBySchoolId(school_id: string): Promise<any> {
    return countStaffByCondition({
        school_id
    })
}

async function _getTotalTeacherBySchoolId(school_id: string): Promise<any> {
    return countTeacherByCondition({
        school_id
    })
}

async function _getTotalClassBySchoolId(school_id: string): Promise<any> {
    return countClassByCondition({
        school_id
    })
}

async function _validateDuplicateSchool(npsn: string, school_id?: string): Promise<any> {
    return findSchool({
        npsn: {
            equals: npsn,
            mode: 'insensitive'
        },
        ...(school_id && {
            school_id: {
                not: school_id
            }
        })
    })
}

const schoolFacilityService = {
    getList,
    getSchoolDetail,
    create,
    update,
    deleteSchool,
    findById,
    findByName,
    getListFoundationSchools,
    schoolSummary,
}

export default schoolFacilityService
import { CreateSchema, GetListSchema, UpdateSchema } from "../validations/teacher.schema"

import { createTeacher, deleteTeacherModel, findTeacher, findTeachersWithCondition, updateTeacher } from "../models/teacher.model"
import { generateOrderBy, generatePagination, generateTotalPage, validatePhoneNumber } from "../utils/general.utils"
import { TeacherUncheckedCreateInput, TeacherUncheckedUpdateInput, TeacherWhereInput } from "../types/prisma.types"
import HttpError from "../utils/error-handler.utils"
import { CreateUserPayload, NullishString } from "../types/app.types"
import { StaffStatus, EducationLevel, Gender } from "../generated/client"
import apiClient from "../utils/api-client.utils"
import moment from "moment"
import { parseEnumFilter } from "../utils/general.utils"
import { uploadImage } from "./api-client/master.client"

async function getList(params: GetListSchema, school_id?: NullishString): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        school,
        education,
        gender,
        status
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: TeacherWhereInput = {
        ...(parseEnumFilter(education, EducationLevel, "education_level") ?? {}),
        ...(parseEnumFilter(gender, Gender, 'gender') ?? {}),
        ...(parseEnumFilter(status, StaffStatus, 'status') ?? {}),
        ...(school && {
            school_id: school
        }),
        ...(search && {
            OR: [
                {
                    full_name: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    nuptk: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    nik: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    email: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    phone: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
            ]
        }),
    };

    let [count, teachers] = await findTeachersWithCondition(where, qSort, pagination)

    const items = (teachers || []).map((teacher) => ({
        ...teacher,
        created_by: teacher.created_by,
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

async function getTeacherDetail(id: string, user_id?: NullishString): Promise<any> {
    const selectedTeacher = await findTeacher({
        id
    });

    if (!selectedTeacher) {
        throw new HttpError('Teacher not found', 400)
    }

    return selectedTeacher
}

async function findById(teacher_id: string): Promise<any> {
    return findTeacher({
        id: teacher_id
    })
}

async function create(payload: CreateSchema, user_id: string): Promise<any> {
    const {
        nuptk,
        school_id,
    } = payload

    const validPhone = await validatePhoneNumber(payload.phone)
    const findDuplicate = await _validateDuplicateTeacher(nuptk, school_id);

    if (findDuplicate) {
        throw new HttpError('NUPTK has been registered on system!', 400)
    }

    const inputData: TeacherUncheckedCreateInput = {
        ...payload
    }

    if (payload?.picture) {
        const uploadProfile = await uploadImage(payload.picture, "profile/teacher")

        inputData.picture = uploadProfile?.url || "";
    }

    inputData.birth_date = moment(payload.birth_date).toISOString()
    inputData.join_date = moment(payload.join_date).toISOString()

    const teacher = await createTeacher({
        ...inputData,
        status: StaffStatus.ACTIVE,
        created_at: moment().toISOString(),
        created_by: user_id,
    })

    const userPayload: CreateUserPayload = {
        email: payload.email,
        phone_number: validPhone,
        name: payload.full_name,
        entity: 'GURU',
        entity_id: teacher.id,
        role_id: null,
        school_id: school_id,
    }

    await apiClient({
        method: 'POST',
        url: process.env.USER_SERVICE_HOST + `/internal/user/register`,
        payload: {
            user: userPayload,
            additional: {
                template_code: "WA_TEACHER_CREATE",
            }
        }
    })

    if (!teacher) {
        throw new HttpError('Something went wrong!', 500)
    }

    return teacher
}

async function update(payload: UpdateSchema, id: string, user_data: any): Promise<any> {
    const {
        nuptk,
    } = payload

    const {
        user_id,
    } = user_data

    const selectedTeacher = await findTeacher({
        id: id
    });

    if (!selectedTeacher) {
        throw new HttpError('Selected data not found', 400)
    }

    let updateData: TeacherUncheckedUpdateInput = {
        ...payload
    };
    if (nuptk) {
        const findOrder = await _validateDuplicateTeacher(nuptk, selectedTeacher.school_id, id)

        if (findOrder) {
            throw new HttpError('NUPTK has been registered on system!', 400)
        }

        updateData.nuptk = nuptk
    }

    if (selectedTeacher) {
        if (payload?.picture && payload?.picture !== selectedTeacher?.picture) {
            const uploadProfile = await uploadImage(payload.picture, "profile/teacher")

            updateData.picture = uploadProfile?.url || "";
        }
    }
    return updateTeacher({
        ...updateData,
        updated_at: moment().toISOString(),
        updated_by: user_id,
    }, {
        id
    })
}

async function deleteTeacher(id: string, user_id: string): Promise<any> {
    const selectedTeacher = await findTeacher({
        id: id
    });

    if (!selectedTeacher) {
        throw new HttpError('Teacher not found', 400)
    }

    return deleteTeacherModel(id)
}

async function _validateDuplicateTeacher(nuptk: string, school_id: string, teacher_id?: string): Promise<any> {
    return findTeacher({
        nuptk,
        school_id,
        ...(teacher_id && {
            id: {
                not: teacher_id
            }
        })
    })
}

const schoolFacilityService = {
    getList,
    getTeacherDetail,
    create,
    update,
    deleteTeacher,
    findById,
}

export default schoolFacilityService
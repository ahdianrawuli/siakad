import { CreateHomeroomSchema, CreateSchema, GetListSchema, UpdateSchema } from "../validations/class.schema"

import { createClass, deleteClassModel, findClass, findClasssWithCondition, updateClass } from "../models/class.model"
import { generateOrderBy, generatePagination, generateTotalPage, validatePhoneNumber } from "../utils/general.utils"
import { ClassOrderByWithRelationInput, ClassUncheckedUpdateInput, ClassWhereInput, SortOrder } from "../types/prisma.types"
import HttpError from "../utils/error-handler.utils"
import { CreateUserPayload } from "../types/app.types"
import apiClient from "../utils/api-client.utils"
import moment from "moment"
import { getStudentCountByClass } from "./api-client/student.client"

async function getList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        class_grade,
        program_study,
        flag_active
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)
    let queryGrade: ClassWhereInput;
    let queryStudy: ClassWhereInput;

    if (class_grade) {
        const arrSelectedClassGrade = class_grade.split(",");
        if (arrSelectedClassGrade.length > 0) {
            const arrClassGrade = arrSelectedClassGrade.reduce<number[]>((acc, el) => {
                const formatted = el.toUpperCase()

                acc.push(Number(formatted));

                return acc;
            }, []);

            queryGrade = {
                class_grade: {
                    in: arrClassGrade
                }
            }
        }
    }

    if (program_study) {
        const arrSelectedProgramStudy = program_study.split(",");
        if (arrSelectedProgramStudy.length > 0) {
            const arrProgramStudy = arrSelectedProgramStudy.reduce<string[]>((acc, el) => {
                const formatted = el.toUpperCase()

                acc.push(formatted);

                return acc;
            }, []);

            queryStudy = {
                program_study: {
                    in: arrProgramStudy
                }
            }
        }
    }

    let where: ClassWhereInput = {
        ...queryGrade,
        ...queryStudy,
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        school_id,
    };

    if (flag_active) {
        where.flag_active = (flag_active === 'true')
    }

    let [count, classes] = await findClasssWithCondition(where, qSort, pagination)

    const items = await Promise.all(
        (classes || []).map(async (row: any) => {
            const getStudentClassCount = await getStudentCountByClass(row.id)

            return {
                ...row,
                student_count: getStudentClassCount,
                created_by: row.created_by,
            }
        })
    );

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

async function getHomeroomList(params: GetListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = _generateHomeroomOrderBy(sort)
    const querySearch: any = {
        contains: search,
        mode: 'insensitive',
    }

    const where: ClassWhereInput = {
        ...(search && {
            OR: [
                {
                    class_name: querySearch
                },
                {
                    homeroom_teacher: {
                        OR: [
                            {
                                full_name: querySearch
                            },
                            {
                                nip: querySearch
                            },
                        ]

                    }
                }
            ]

        }),
        school_id,
        homeroom_teacher: {
            isNot: null
        }
    };

    let [count, classes] = await findClasssWithCondition(where, qSort, pagination)

    const items = await Promise.all(
        (classes || []).map(async (row: any) => {
            return {
                id: row.id,
                teacher: {
                    id: row.homeroom_teacher?.id,
                    name: row.homeroom_teacher?.full_name,
                    nip: row.homeroom_teacher?.nip,
                },
                "class": {
                    id: row.id,
                    class_name: row.class_name,
                    class_grade: row.class_grade,
                    program_study: row.program_study,
                },
                created_by: row.created_by,
            }
        })
    )
        ;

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

async function getClassDetail(id: string): Promise<any> {
    const selectedClass = await findClass({
        id
    }, {
        homeroom_teacher: true,
    });

    if (!selectedClass) {
        throw new HttpError('Class not found', 400)
    }

    return selectedClass
}

async function getClassBySchoolId(school_id: string): Promise<any> {
    const classInfo = await findClass({
        school_id: school_id
    })

    if (!classInfo) {
        throw new HttpError('Class not found', 400)
    }

    return {
        ...classInfo,
        student_count: await getStudentCountByClass(classInfo.id)
    }
}

async function findById(class_id: string): Promise<any> {
    return findClass({
        id: class_id
    })
}

async function create(payload: CreateSchema, user_data: any): Promise<any> {
    const {
        class_name,
        class_grade,
        program_study,
        academic_year,
    } = payload

    const findDuplicate = await _validateDuplicateClass(class_name, user_data.school_id);

    if (findDuplicate) {
        throw new HttpError('Class has been created!', 400)
    }

    const insertClass = await createClass({
        ...payload,
        school_id: user_data.school_id,
        flag_active: true,
        created_at: moment().toISOString(),
        created_by: user_data.user_id,
    })

    if (!insertClass) {
        throw new HttpError('Something went wrong!', 500)
    }

    return insertClass
}

async function addClassHomeroom(payload: CreateHomeroomSchema, user_data: any): Promise<any> {
    const {
        class_id,
        teacher_id,
    } = payload

    const update = await updateClass({
        homeroom_teacher_id: teacher_id
    }, {
        id: class_id
    }, {
        id: true,
        class_name: true,
        homeroom_teacher: {
            select: {
                id: true,
                full_name: true,
                nip: true,
            }
        },
    })

    return update
}

async function update(payload: UpdateSchema, class_id: string, user_data: any): Promise<any> {
    const {
        class_name,
        class_grade,
        program_study,
        academic_year,
        homeroom_teacher,
        status,
    } = payload

    const {
        user_id,
        school_id,
    } = user_data

    let updateData: ClassUncheckedUpdateInput = {
        homeroom_teacher_id: homeroom_teacher,
        class_grade,
        program_study,
        academic_year,
        flag_active: status,
    };
    if (class_name) {
        const findOrder = await _validateDuplicateClass(class_name, school_id, class_id)

        if (findOrder) {
            throw new HttpError('Academic year has been created!', 400)
        }

        updateData.academic_year = academic_year
        updateData.class_name = class_name
    }

    return updateClass({
        ...updateData,
        updated_by: user_id,
    }, {
        id: class_id
    })
}

async function deleteClass(id: string, user_id: string): Promise<any> {
    const selectedClass = await findClass({
        id
    });

    if (!selectedClass) {
        throw new HttpError('School Facility not found', 400)
    }

    return deleteClassModel(id)
}

async function _validateDuplicateClass(class_name: string, school_id: string, class_id?: string): Promise<any> {
    return findClass({
        class_name,
        school_id,
        ...(class_id && {
            id: {
                not: class_id
            }
        })
    })
}

function _generateHomeroomOrderBy(sort: string | null | undefined): ClassOrderByWithRelationInput {
    if (sort) {
        const splitted = sort.split(':')
        switch (sort[0]) {
            case 'name':
                return {
                    homeroom_teacher: {
                        full_name: sort[1] as SortOrder
                    }
                }
            case 'nip':
                return {
                    homeroom_teacher: {
                        nip: sort[1] as SortOrder
                    }
                }
            default:
                return {
                    class_name: sort[1] as SortOrder
                }
        }
    }

    return {
        created_at: 'desc'
    }
}

const classService = {
    getList,
    getHomeroomList,
    getClassDetail,
    getClassBySchoolId,
    create,
    addClassHomeroom,
    update,
    deleteClass,
    findById,
}

export default classService
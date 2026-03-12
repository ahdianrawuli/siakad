import moment from "moment";
import {
    findViolationMaster,
    findViolationMastersWithCondition,
    storeViolationMaster,
    updateViolationMaster,
    findStudentViolation,
    findStudentViolationsWithCondition,
    storeStudentViolation,
    updateStudentViolation,
} from "../models/student-violation.model";
import { LoggedInUserdata } from "../types/app.types";
import { StudentViolationWhereInput, ViolationMasterWhereInput } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import { generateOrderBy, generatePagination, generateTotalPage, strDateToIso } from "../utils/general.utils";
import {
    CreateViolationSchema,
    UpdateViolationSchema,
    ViolationListSchema,
    CreateStudentViolationSchema,
    UpdateStudentViolationSchema,
    StudentViolationListSchema,
    StudentListsViolationSchema,
} from "../validations/student-violation.schema";
import studentService from "./student.service";

async function getListViolationMaster(params: ViolationListSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: ViolationMasterWhereInput = {
        ...(search && {
            OR: [
                {
                    description: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
                {
                    code: {
                        contains: search,
                        mode: 'insensitive',
                    },
                },
            ]

        }),
        school_id,
    };

    let [count, violations] = await findViolationMastersWithCondition(where, qSort, pagination)

    return {
        item: violations,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function getViolationMasterDetail(id: string): Promise<any> {
    return findViolationMaster({
        id
    })
}

async function createViolationMaster(payload: CreateViolationSchema, user_data: LoggedInUserdata): Promise<any> {
    const findDuplicate = await findViolationMaster({
        description: payload.description,
        school_id: user_data.school_id,
    })

    if (findDuplicate) {
        throw new HttpError('Violation has been created before.', 400)
    }

    const violation = await storeViolationMaster({
        code: payload.code,
        description: payload.description,
        category: payload.category,
        point: payload.point,
        recommendation_sanction: payload.recommend_sanction,
        school_id: user_data.school_id,
        created_by: user_data.user_id,
    })

    if (!violation) {
        throw new HttpError('Something went wrong. Please try again later', 500)
    }

    return violation
}

async function editViolationMaster(payload: UpdateViolationSchema, violation_id: string, user_data: LoggedInUserdata): Promise<any> {
    const findDuplicate = await findViolationMaster({
        description: payload.description,
        school_id: user_data.school_id,
        id: {
            notIn: [violation_id]
        }
    })

    if (findDuplicate) {
        throw new HttpError('Violation has been created before.', 400)
    }

    const violation = await updateViolationMaster({
        code: payload.code,
        description: payload.description,
        category: payload.category,
        point: payload.point,
        recommendation_sanction: payload.recommend_sanction,
        school_id: user_data.school_id,
        updated_at: moment().format(),
        updated_by: user_data.user_id,
    }, {
        id: violation_id
    })

    if (!violation) {
        throw new HttpError('Something went wrong. Please try again later', 500)
    }

    return violation
}

async function deleteViolationMaster(id: string, user_id: string): Promise<any> {
    const selectedMenu = await findViolationMaster({
        id
    });

    if (!selectedMenu) {
        throw new HttpError('Violation not found!', 400)
    }

    const deleteViolationMaster = await updateViolationMaster({
        deleted_at: moment().format(),
        deleted_by: user_id,
    }, {
        id
    })

    return {
        id: deleteViolationMaster.id,
        deleted_at: deleteViolationMaster.deleted_at,
        deleted_by: deleteViolationMaster.deleted_by,
    }
}

//STUDENT VIOLATION
async function getListStudentViolation(params: StudentViolationListSchema, student_id: string, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: StudentViolationWhereInput = {
        ...(search && {
            violation: {
                OR: [
                    {
                        description: {
                            contains: search,
                            mode: 'insensitive',
                        },
                    },
                    {
                        code: {
                            contains: search,
                            mode: 'insensitive',
                        },
                    },
                ]
            }
        }),
        student_id,
    };

    let [count, violations] = await findStudentViolationsWithCondition(where, qSort, pagination)

    return {
        item: violations,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

//STUDENT VIOLATION
async function getStudentViolationLists(params: StudentListsViolationSchema, school_id: string): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        student_name,
        violation_code,
        violation_category,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: StudentViolationWhereInput = {
        ...(search && {
        }),
    };

    const include = {
        student: {
            select: {
                name: true,
                nisn: true,
            }
        },
        violation: {
            select: {
                code: true,
                category: true,
                description: true,
                recommendation_sanction: true,
            }
        }
    }

    let [count, violations] = await findStudentViolationsWithCondition(where, qSort, pagination, include)

    return {
        item: violations,
        meta: {
            page: Number(page),
            limit: Number(limit),
            total_page: generateTotalPage(count, Number(limit) || 10),
            total_items: count,
        }
    }
}

async function getStudentViolationDetail(id: number, user_data: LoggedInUserdata): Promise<any> {
    const studentViolation = await findStudentViolation({
        id
    }, {
        student: {
            select: {
                id: true,
                school_id: true,
                name: true,
            }
        },
        violation: {
            select: {
                school_id: true,
                code: true,
                category: true,
                description: true,
                point: true,
            }
        }
    })

    if (!studentViolation) throw new HttpError('Data not found', 404)

    await _validateSelectedStudentViolation(studentViolation.student.id, user_data.school_id)

    return studentViolation
}

async function createStudentViolation(payload: CreateStudentViolationSchema, user_data: LoggedInUserdata): Promise<any> {
    await _validateSelectedStudentViolation(payload.student_id, user_data.school_id, payload.violation_id)
    const findDuplicate = await findStudentViolation({
        student_id: payload.student_id,
        violation_id: payload.violation_id,
        committed_at: strDateToIso(payload.commited_at),
    })

    if (findDuplicate) {
        throw new HttpError('Violation has been created before.', 400)
    }

    const violation = await storeStudentViolation({
        student_id: payload.student_id,
        violation_id: payload.violation_id,
        committed_at: strDateToIso(payload.commited_at),
        sanction: payload.sanction,
        sanction_effective_date: strDateToIso(payload.sanction_effective_date),
        sanction_end_date: strDateToIso(payload.sanction_end_date),
        created_by: user_data.user_id,
    })

    if (!violation) {
        throw new HttpError('Something went wrong. Please try again later', 500)
    }

    return violation
}

async function editStudentViolation(payload: UpdateStudentViolationSchema, student_violation_id: number, user_data: LoggedInUserdata): Promise<any> {
    await _validateSelectedStudentViolation(payload.student_id, user_data.school_id, payload.violation_id)
    const violation = await updateStudentViolation({
        student_id: payload.student_id,
        violation_id: payload.violation_id,
        committed_at: strDateToIso(payload.commited_at),
        sanction: payload.sanction,
        sanction_effective_date: strDateToIso(payload.sanction_effective_date),
        sanction_end_date: strDateToIso(payload.sanction_end_date),
        updated_at: moment().format(),
        updated_by: user_data.user_id,
    }, {
        id: student_violation_id
    })

    if (!violation) {
        throw new HttpError('Something went wrong. Please try again later', 500)
    }

    return violation
}

async function deleteStudentViolation(id: number, user_data: LoggedInUserdata): Promise<any> {
    const selectedData = await findStudentViolation({
        id
    });
    await _validateSelectedStudentViolation(selectedData.student_id, user_data.school_id)

    if (!selectedData) {
        throw new HttpError('Violation not found!', 400)
    }

    const deleteStudentViolation = await updateStudentViolation({
        deleted_at: moment().format(),
        deleted_by: user_data.user_id,
    }, {
        id
    })

    return {
        id: deleteStudentViolation.id,
        deleted_at: deleteStudentViolation.deleted_at,
        deleted_by: deleteStudentViolation.deleted_by,
    }
}

async function _validateSelectedStudentViolation(selected_student_id: string, user_school_id: string, selected_violation_id?: string): Promise<void> {
    let allowed = true
    const student = await studentService.findById(selected_student_id)
    if (!student || student.school_id !== user_school_id) {
        allowed = false
    }

    if (selected_violation_id) {
        const violationMaster = await getViolationMasterDetail(selected_violation_id)
        if (violationMaster.school_id !== user_school_id) {
            allowed = false
        }
    }

    if (!allowed) {
        throw new HttpError('Forbidden action.', 403)
    }
}

export default {
    getListViolationMaster,
    getViolationMasterDetail,
    createViolationMaster,
    editViolationMaster,
    deleteViolationMaster,
    getListStudentViolation,
    getStudentViolationLists,
    getStudentViolationDetail,
    createStudentViolation,
    editStudentViolation,
    deleteStudentViolation,
}
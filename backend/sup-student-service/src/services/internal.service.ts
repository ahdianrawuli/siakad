import { ByGradeAndProgramStudy, GetStudentListByClassSchema, StudentClassAddSchema, StudentClassBulkUpdateSchema, StudentClassUpdateSchema } from "../validations/student.schema"

import { countStudentsWithCondition, countStudentWithCondition, createStudentClass, findStudent, findStudentsClassWithCondition, findStudentsWithCondition, updateManyStudentClass, updateStudentClass } from "../models/student.model"
import HttpError from "../utils/error-handler.utils"
import moment from "moment"
import { StudentClassStatusEnum, StudentStatus } from "../generated/client"
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils"
import { StudentClassWhereInput, StudentWhereInput } from "../types/prisma.types"
import { studentStatuses } from "../utils/mapping.utils"
import { getClassDetailById } from "./api-client/school.client"

async function addStudentClass(payload: StudentClassAddSchema): Promise<any> {
    const student = await findStudent({
        id: payload.student_id
    })

    if (!student) {
        throw new HttpError('Invalid selected data', 400)
    }

    const classInfo = await getClassDetailById(payload.class_id)
    console.log(classInfo, "CLASS INFO")
    if (!classInfo) throw new HttpError('Data kelas tidak ditemukan', 400)

    return createStudentClass({
        student_id: student.id,
        class_id: payload.class_id,
        class_name: classInfo.data?.class_name || null,
        class_grade: classInfo.data?.class_grade || null,
        class_program_study: classInfo.data?.program_study || null,
        status: payload.type,
        created_at: moment().toDate(),
        created_by: payload.created_by,
    })
}

async function updateClassStatus(payload: StudentClassUpdateSchema, student_id: string): Promise<any> {
    const student = await findStudent({
        id: student_id,
    }, {
        student_class: true
    })

    if (!student) {
        throw new HttpError('Invalid selected data', 400)
    }

    const action = payload.type

    const findEligibleStatus = action === StudentClassStatusEnum.ACTIVE ? StudentClassStatusEnum.PLANNED : StudentClassStatusEnum.ACTIVE

    const studentClasses = student.student_class
    console.log(studentClasses)

    const [class_id] = studentClasses.map((studentClass: any) => {
        if (studentClass.status === findEligibleStatus) {
            return studentClass.id
        }
    })

    if (!class_id) {
        throw new HttpError('Invalid action type', 400)
    }

    return updateStudentClass({
        status: payload.type,
        updated_by: payload.updated_by
    }, {
        id: Number(class_id)
    })
}

async function updateBulkClassStatus(payload: StudentClassBulkUpdateSchema, class_id: string): Promise<any> {
    const findStatus = payload.type === StudentClassStatusEnum.ACTIVE ? StudentClassStatusEnum.PLANNED : StudentClassStatusEnum.ACTIVE
    const students = await findStudentsClassWithCondition({
        class_id: class_id,
        status: findStatus
    })

    if (students.length < 1) {
        throw new HttpError('There is no active student in selected class', 400)
    }

    const update = await updateManyStudentClass({
        status: payload.type,
        updated_by: payload.updated_by
    }, {
        class_id: class_id,
        status: findStatus,
    })

    return null
}

async function getListStudentByClass(params: GetStudentListByClassSchema): Promise<any> {
    const {
        page,
        limit,
        search,
        sort,
        class_id,
    } = params

    const pagination = generatePagination(page, limit)

    const qSort = generateOrderBy(sort)

    const where: StudentWhereInput = {
        ...(search && {
            name: {
                contains: search,
                mode: 'insensitive',
            },
        }),
        student_class: {
            some: {
                class_id,
                status: StudentClassStatusEnum.ACTIVE
            }
        },
    };

    let [count, students] = await findStudentsWithCondition(where, qSort, pagination)

    const items = (students || []).map((student) => ({
        ...student,
        created_by: student.created_by,
        status: studentStatuses(student.status),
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

async function getStudentClassCount(class_id: string): Promise<any> {
    return countStudentWithCondition({
        class_id
    })
}

async function getStudentSchoolCount(school_id: string): Promise<any> {
    return countStudentsWithCondition({
        school_id,
        status: StudentStatus.ACTIVE
    })
}

async function getListStudentByGradeAndProgramStudy(params: ByGradeAndProgramStudy): Promise<any> {
    const {
        grade,
        program_study,
    } = params

    const studentCondition: StudentClassWhereInput = {
        class_grade: grade
    }

    if (program_study && program_study !== 'all') {
        studentCondition.class_program_study = program_study
    }

    // how to get students in specific grade and program study
    const students = await findStudentsClassWithCondition(studentCondition)

    return students
}

const internalService = {
    addStudentClass,
    updateClassStatus,
    getListStudentByClass,
    updateBulkClassStatus,
    getStudentClassCount,
    getStudentSchoolCount,
    getListStudentByGradeAndProgramStudy,
}

export default internalService
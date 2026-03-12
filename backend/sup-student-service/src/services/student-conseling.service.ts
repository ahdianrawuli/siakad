import { LoggedInUserdata } from "../types/app.types";
import { StudentConselingWhereInput } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import { generateOrderBy, generatePagination, generateTotalPage, strDateToIso } from "../utils/general.utils";
import {
    CreateStudentConselingSchema,
    UpdateStudentConselingSchema,
    StudentConselingListSchema,
    ApprovalStudentConselingSchema,
    ResultStudentConselingSchema,
} from "../validations/student-conseling.schema";
import studentService from "./student.service";
import studentConselingModel from "../models/student-conseling.model";
import moment from "moment";
import { ConselingStatus } from "../generated/client";

class StudentConselingService {
    async getStudentConselingLists(params: StudentConselingListSchema, school_id: string): Promise<any> {
        const {
            page,
            limit,
            search,
            sort,
            status,
        } = params

        const pagination = generatePagination(page, limit)

        const qSort = generateOrderBy(sort)

        const where: StudentConselingWhereInput = {
            ...(status && {
                status
            }),
            ...(search && {
                OR: [
                    {
                        student: {
                            OR: [
                                {
                                    name: {
                                        contains: search,
                                        mode: 'insensitive'
                                    }
                                },
                                {
                                    nik: {
                                        contains: search,
                                        mode: 'insensitive'
                                    }
                                },
                            ]
                        }
                    },
                ]
            }),
        };

        const include = {
            student: {
                select: {
                    name: true,
                    nik: true,
                }
            }
        }

        let [count, achievements] = await studentConselingModel.findStudentConselingsWithCondition(where, qSort, pagination, include)

        return {
            item: achievements,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total_page: generateTotalPage(count, Number(limit) || 10),
                total_items: count,
            }
        }
    }

    async getStudentConselingDetail(id: string, user_data: LoggedInUserdata): Promise<any> {
        const studentConseling = await studentConselingModel.findStudentConseling({
            id
        }, {
            student: {
                select: {
                    id: true,
                    school_id: true,
                    name: true,
                }
            },
        })

        if (!studentConseling) throw new HttpError('Data not found', 404)

        await this._validateSelectedStudentConseling(studentConseling.student.id, user_data.school_id)

        return studentConseling
    }

    async createStudentConseling(payload: CreateStudentConselingSchema, user_data: LoggedInUserdata): Promise<any> {
        const {
            student_id,
            category,
            date,
        } = payload

        const conselingDate = moment(date).toDate()
        await this._validateSelectedStudentConseling(student_id, user_data.school_id)
        const findDuplicate = await studentConselingModel.findStudentConseling({
            student_id,
            category,
            date: conselingDate,
        })

        if (findDuplicate) {
            throw new HttpError('Conseling has been created.', 400)
        }

        const conseling = await studentConselingModel.storeStudentConseling({
            ...payload,
            date: strDateToIso(date) || new Date(),
            created_by: user_data.user_id,
            created_at: moment().toDate(),
        })

        if (!conseling) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return conseling
    }

    async editStudentConseling(payload: UpdateStudentConselingSchema, student_conseling_id: string, user_data: LoggedInUserdata): Promise<any> {
        const conselingData = await studentConselingModel.findStudentConseling({
            id: student_conseling_id
        })

        if (!conselingData) throw new HttpError('Invalid selected data', 400)

        await this._validateSelectedStudentConseling(conselingData.student_id, user_data.school_id)
        const conseling = await studentConselingModel.updateStudentConseling({
            ...payload,
            date: strDateToIso(payload.date) || new Date(),
            updated_by: user_data.user_id,
        }, {
            id: student_conseling_id
        })

        if (!conseling) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return conseling
    }

    async approveStudentConseling(payload: ApprovalStudentConselingSchema, student_conseling_id: string, user_data: LoggedInUserdata): Promise<any> {
        const conselingData = await studentConselingModel.findStudentConseling({
            id: student_conseling_id
        })

        if (!conselingData) throw new HttpError('Invalid selected data', 400)

        const conseling = await studentConselingModel.updateStudentConseling({
            status: payload.status === 'REJECT' ? ConselingStatus.REJECTED : ConselingStatus.SCHEDULED,
            reject_reason: payload.reason,
            updated_by: user_data.user_id,
        }, {
            id: student_conseling_id
        })

        if (!conseling) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return conseling
    }

    async deleteStudentConseling(id: string, user_data: LoggedInUserdata): Promise<any> {
        const selectedData = await studentConselingModel.findStudentConseling({
            id
        });
        await this._validateSelectedStudentConseling(selectedData.student_id, user_data.school_id)

        if (!selectedData) {
            throw new HttpError('Conseling data not found!', 400)
        }

        return studentConselingModel.deleteStudentConselingById(id)
    }

    async resultStudentConseling(payload: ResultStudentConselingSchema, student_conseling_id: string, user_data: LoggedInUserdata): Promise<any> {
        const conselingData = await studentConselingModel.findStudentConseling({
            id: student_conseling_id
        })

        if (!conselingData) throw new HttpError('Invalid selected data', 400)

        await this._validateSelectedStudentConseling(conselingData.student_id, user_data.school_id)
        const conseling = await studentConselingModel.updateStudentConseling({
            ...payload,
            status: ConselingStatus.CLOSED,
            updated_by: user_data.user_id,
        }, {
            id: student_conseling_id
        })

        if (!conseling) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return conseling
    }

    async ackStudentConseling(student_conseling_id: string, user_data: LoggedInUserdata): Promise<any> {
        const conselingData = await studentConselingModel.findStudentConseling({
            id: student_conseling_id
        })

        if (!conselingData) throw new HttpError('Invalid selected data', 400)

        await this._validateSelectedStudentConseling(conselingData.student_id, user_data.school_id)
        const conseling = await studentConselingModel.updateStudentConseling({
            ack_by: user_data.user_id,
            ack_at: moment().toDate(),
        }, {
            id: student_conseling_id
        })

        if (!conseling) {
            throw new HttpError('Something went wrong. Please try again later', 500)
        }

        return conseling
    }

    async _validateSelectedStudentConseling(selected_student_id: string, user_school_id: string): Promise<void> {
        let allowed = true
        const student = await studentService.findById(selected_student_id)
        if (!student || student.school_id !== user_school_id) {
            allowed = false
        }

        if (!allowed) {
            throw new HttpError('Forbidden action.', 403)
        }
    }
}

export default new StudentConselingService()
import moment from "moment";
import extracurricularModel from "../models/extracurricular.model";
import { ServerErrorMessage, StudentNotFoundErrorMessage } from "../types/const/error.const";
import { ExtracurricularStudentUncheckedCreateInput, ExtracurricularWhereInput } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils";
import { GetListSchema, UpdateSchema, CreateSchema, AddExtracurricularStudentSchema, UpdateExtracurricularStudentSchema } from "../validations/extracurricular.schema";
import { getStudentByStudentId } from "./api-client/student.client";

class ExtracurricularService {
    async getExtracurricularList(params: GetListSchema, school_id: string): Promise<any> {
        const {
            page,
            limit,
            search,
            sort,
        } = params

        const pagination = generatePagination(page, limit)

        const qSort = generateOrderBy(sort)

        let where: ExtracurricularWhereInput = {
            ...(search && {
                name: {
                    contains: search,
                    mode: 'insensitive'
                }
            }),
            school_id,
        };

        let [count, extracurriculars] = await extracurricularModel.findExtracurricularWithCondition(where, qSort, pagination, {
            _count: {
                select: {
                    studentExtracurriculars: true
                }
            }
        })

        return {
            item: extracurriculars,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total_page: generateTotalPage(count, Number(limit) || 10),
                total_items: count,
            }
        }
    }

    async createExtracurricular(payload: CreateSchema, user_data: any): Promise<any> {
        const {
            name,
            school_id,
            order,
            description,
            image,
        } = payload

        const validate = await this._validateDuplicateInput(school_id, name)
        if (!validate) {
            throw new HttpError('Ekstrakurikuler sudah ada', 400)
        }

        const insert = await extracurricularModel.createExtracurricular({
            name,
            school_id,
            order,
            description,
            images: image,
            created_by: user_data.user_id,
        })

        if (!insert) {
            throw new HttpError(ServerErrorMessage, 500)
        }

        return insert
    }

    async updateExtracurricular(payload: UpdateSchema, id: string, user_data: any): Promise<any> {
        const {
            name,
            description,
            order,
            image,
        } = payload

        const {
            user_id,
            school_id,
        } = user_data

        const selectedData = await extracurricularModel.findExtracurricular({
            id
        })
        if (!selectedData || selectedData.school_id != school_id) throw new HttpError('Data tidak ditemukan', 400)

        const validate = await this._validateDuplicateInput(user_data.school_id, name, id)
        if (!validate) {
            throw new HttpError('Ekstrakurikuler sudah ada', 400)
        }

        return extracurricularModel.updateExtracurricular({
            name,
            description,
            order,
            images: image,
            updated_at: moment().toISOString(),
            updated_by: user_id,
        }, {
            id: id
        })
    }

    async detailExtracurricular(id: string): Promise<any> {
        const data = await extracurricularModel.findExtracurricular({
            id
        }, {
            _count: {
                select: {
                    studentExtracurriculars: true
                }
            },
            studentExtracurriculars: {
                select: {
                    student_id: true,
                    student_class: true,
                    student_name: true,
                    student_nis: true,
                    student_nisn: true,
                }
            }
        })

        if (!data) throw new HttpError('Data tidak ditemukan', 400)

        return data
    }

    async deleteExtracurricular(id: string, user_data: any): Promise<any> {
        const {
            user_id,
        } = user_data

        const selectedData = await extracurricularModel.findExtracurricular({
            id
        })

        if (!selectedData) {
            throw new HttpError('Data tidak ditemukan', 400)
        }

        return extracurricularModel.deleteExtracurricularById(id)
    }

    async addExtracurricularStudent(payload: AddExtracurricularStudentSchema, user_data: any): Promise<any> {
        const {
            student_id,
            extracurricular_id,
        } = payload

        const collectStudents = [];
        for (const student of student_id) {
            try {
                const studentInfo = await this._getStudentInfo(student);
                collectStudents.push({
                    student_id: studentInfo.student_id,
                    student_name: studentInfo.student_name,
                    student_class: studentInfo.student_class,
                    student_nisn: studentInfo.student_nisn,
                    student_nis: studentInfo.student_nis,
                    extracurricular_id
                });
            } catch (err) {
                console.error(`[Error retrieve student: ${student}]`);
                continue; // <-- bisa
            }
        }

        if (collectStudents.length > 0) {
            await extracurricularModel.addStudentExtracurricularStudent(collectStudents)
        }

        return collectStudents
    }

    async updateExtracurricularStudent(id: number, payload: UpdateExtracurricularStudentSchema, user_data: any): Promise<any> {
        const selectedData = await extracurricularModel.findStudentExtracurricularStudentById(id)
        if (!selectedData) throw new HttpError('Data tidak ditemukan', 400)

        return await extracurricularModel.updateStudentExtracurricularStudent({
            join_date: new Date(payload.join_date),
            status: payload.status,
            updated_at: new Date(),
            updated_by: user_data.user_id,
        }, {
            id
        })
    }

    async _validateDuplicateInput(school_id: string, name: string, id?: string): Promise<boolean> {
        console.log({
            name,
            school_id,
            ...(id && {
                id: {
                    not: id
                }
            })
        })
        const existData = await extracurricularModel.findExtracurricular({
            name,
            school_id,
            ...(id && {
                id: {
                    not: id
                }
            })
        })

        return existData ? false : true
    }

    async _getStudentInfo(student_id: string): Promise<any> {
        const studentInfo = await getStudentByStudentId(student_id)
        if (!studentInfo) throw new HttpError(StudentNotFoundErrorMessage, 400)

        return {
            student_id: studentInfo.id,
            student_name: studentInfo.name,
            student_class: studentInfo.student_class[0]?.class_name || null,
            student_nisn: studentInfo.nisn,
            student_nis: studentInfo?.nis || null,
        }
    }
}

export default new ExtracurricularService()
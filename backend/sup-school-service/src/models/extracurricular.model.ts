import { ExtracurricularInclude, ExtracurricularOrderByWithRelationInput, ExtracurricularSelect, ExtracurricularStudentSelect, ExtracurricularStudentUncheckedCreateInput, ExtracurricularStudentUncheckedUpdateInput, ExtracurricularStudentWhereUniqueInput, ExtracurricularUncheckedCreateInput, ExtracurricularUncheckedUpdateInput, ExtracurricularWhereInput, ExtracurricularWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

class ExtracurricularModel {
    async findExtracurricularWithCondition(condition: ExtracurricularWhereInput, order: ExtracurricularOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: ExtracurricularInclude): Promise<[number, any[]]> {
        return await Promise.all([
            prisma.extracurriculars.count({
                where: condition
            }),
            prisma.extracurriculars.findMany({
                where: condition,
                take: pagination.take,
                skip: pagination.skip,
                orderBy: order,
                include,
            })
        ])
    }

    async findExtracurricular(condition: ExtracurricularWhereInput, include?: ExtracurricularInclude): Promise<any> {
        return prisma.extracurriculars.findFirst({
            where: condition,
            include,
        })
    }

    async createExtracurricular(payload: ExtracurricularUncheckedCreateInput) {
        return prisma.extracurriculars.create({
            data: payload
        })
    }

    async updateExtracurricular(payload: ExtracurricularUncheckedUpdateInput, condition: ExtracurricularWhereUniqueInput, select?: ExtracurricularSelect) {
        return prisma.extracurriculars.update({
            where: condition,
            data: payload,
            select
        })
    }

    async deleteExtracurricularById(id: string) {
        return prisma.extracurriculars.delete({
            where: {
                id
            },
        })
    }

    async findStudentExtracurricularStudentById(id: number) {
        return prisma.student_extracurricular.findFirst({
            where: {
                id
            }
        })
    }

    async findStudentExtracurricularStudentByStudentId(student_id: string) {
        return prisma.student_extracurricular.findFirst({
            where: {
                student_id
            }
        })
    }

    async addStudentExtracurricularStudent(payload: ExtracurricularStudentUncheckedCreateInput[]) {
        return prisma.student_extracurricular.createMany({
            data: payload
        })
    }

    async updateStudentExtracurricularStudent(payload: ExtracurricularStudentUncheckedUpdateInput, condition: ExtracurricularStudentWhereUniqueInput, select?: ExtracurricularStudentSelect) {
        return prisma.student_extracurricular.update({
            where: condition,
            data: payload,
            select
        })
    }

    async transferStudentExtracurricularStudentById(id: number, new_extracurricular_id: string, student_info: {
        student_id: string,
        student_name: string,
        student_class: string,
        student_nisn: string,
        student_nis: string,
    }) {
        return prisma.student_extracurricular.upsert({
            where: {
                id
            },
            create: {
                extracurricular_id: new_extracurricular_id,
                ...student_info
            },
            update: {
                extracurricular_id: new_extracurricular_id
            }
        })
    }
}

export default new ExtracurricularModel()
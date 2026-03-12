import prisma from '../utils/prisma.utils'
import {
    StudentConselingUncheckedCreateInput,
    StudentConselingOrderByWithRelationInput,
    StudentConselingWhereInput,
    StudentConselingUncheckedUpdateInput,
    StudentConselingWhereUniqueInput,
    StudentConselingInclude,
} from '../types/prisma.types'

class StudentConselingModel {
    async findStudentConselingsWithCondition(condition: StudentConselingWhereInput, order: StudentConselingOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: StudentConselingInclude): Promise<[number, any[]]> {
        return await Promise.all([
            prisma.conseling.count({
                where: condition
            }),
            prisma.conseling.findMany({
                where: condition,
                take: pagination.take,
                skip: pagination.skip,
                orderBy: order,
                include
            })
        ])
    }

    async findStudentConseling(condition: StudentConselingWhereInput, include?: StudentConselingInclude): Promise<any> {
        return prisma.conseling.findFirst({
            where: condition,
            include,
        })
    }

    async storeStudentConseling(payload: StudentConselingUncheckedCreateInput) {
        return prisma.conseling.create({
            data: payload
        })
    }

    async updateStudentConseling(payload: StudentConselingUncheckedUpdateInput, condition: StudentConselingWhereUniqueInput) {
        return prisma.conseling.update({
            where: condition,
            data: payload
        })
    }

    async deleteStudentConselingById(student_achievement_id: string) {
        return prisma.conseling.delete({
            where: {
                id: student_achievement_id
            }
        })
    }
}

export default new StudentConselingModel()
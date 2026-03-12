import prisma from '../utils/prisma.utils'
import {
    StudentAchievementUncheckedCreateInput,
    StudentAchievementOrderByWithRelationInput,
    StudentAchievementWhereInput,
    StudentAchievementUncheckedUpdateInput,
    StudentAchievementWhereUniqueInput,
    StudentAchievementInclude,
} from '../types/prisma.types'

class StudentAchievementModel {
    async findStudentAchievementsWithCondition(condition: StudentAchievementWhereInput, order: StudentAchievementOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: StudentAchievementInclude): Promise<[number, any[]]> {
        return await Promise.all([
            prisma.studentAchievement.count({
                where: condition
            }),
            prisma.studentAchievement.findMany({
                where: condition,
                take: pagination.take,
                skip: pagination.skip,
                orderBy: order,
                include
            })
        ])
    }

    async findStudentAchievement(condition: StudentAchievementWhereInput, include?: StudentAchievementInclude): Promise<any> {
        return prisma.studentAchievement.findFirst({
            where: condition,
            include,
        })
    }

    async storeStudentAchievement(payload: StudentAchievementUncheckedCreateInput) {
        return prisma.studentAchievement.create({
            data: payload
        })
    }

    async updateStudentAchievement(payload: StudentAchievementUncheckedUpdateInput, condition: StudentAchievementWhereUniqueInput) {
        return prisma.studentAchievement.update({
            where: condition,
            data: payload
        })
    }

    async deleteStudentAchievementById(student_achievement_id: string) {
        return prisma.studentAchievement.delete({
            where: {
                id: student_achievement_id
            }
        })
    }
}

export default new StudentAchievementModel()
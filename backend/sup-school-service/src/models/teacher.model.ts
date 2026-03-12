import { TeacherInclude, TeacherOrderByWithRelationInput, TeacherUncheckedCreateInput, TeacherUncheckedUpdateInput, TeacherWhereInput, TeacherWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findTeachersWithCondition(condition: TeacherWhereInput, order: TeacherOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.teacher_user_mast.count(),
        prisma.teacher_user_mast.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findTeacher(condition: TeacherWhereInput, include?: TeacherInclude): Promise<any> {
    return prisma.teacher_user_mast.findFirst({
        where: condition,
        include,
    })
}

async function createTeacher(payload: TeacherUncheckedCreateInput) {
    return prisma.teacher_user_mast.create({
        data: payload
    })
}

async function updateTeacher(payload: TeacherUncheckedUpdateInput, condition: TeacherWhereUniqueInput) {
    return prisma.teacher_user_mast.update({
        where: condition,
        data: payload
    })
}

async function deleteTeacherModel(id: string) {
    return prisma.teacher_user_mast.delete({
        where: {
            id
        }
    })
}

async function countTeacherByCondition(condition: TeacherWhereInput): Promise<any> {
    return prisma.teacher_user_mast.count({
        where: condition,
    })
}

export {
    findTeachersWithCondition,
    createTeacher,
    findTeacher,
    updateTeacher,
    deleteTeacherModel,
    countTeacherByCondition,
}
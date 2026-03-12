import { ClassInclude, ClassOrderByWithRelationInput, ClassSelect, ClassUncheckedCreateInput, ClassUncheckedUpdateInput, ClassWhereInput, ClassWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findClasssWithCondition(condition: ClassWhereInput, order: ClassOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.class_mast.count({
            where: condition
        }),
        prisma.class_mast.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include: {
                homeroom_teacher: {
                    select: {
                        id: true,
                        full_name: true,
                        nip: true,
                    }
                }
            }
        })
    ])
}

async function findClass(condition: ClassWhereInput, include?: ClassInclude): Promise<any> {
    return prisma.class_mast.findFirst({
        where: condition,
        include,
    })
}

async function createClass(payload: ClassUncheckedCreateInput) {
    return prisma.class_mast.create({
        data: payload
    })
}

async function updateClass(payload: ClassUncheckedUpdateInput, condition: ClassWhereUniqueInput, select?: ClassSelect) {
    return prisma.class_mast.update({
        where: condition,
        data: payload,
        select
    })
}

async function deleteClassModel(id: string) {
    return prisma.class_mast.delete({
        where: {
            id
        }
    })
}

async function countClassByCondition(condition: ClassWhereInput): Promise<any> {
    return prisma.class_mast.count({
        where: condition,
    })
}

export {
    findClasssWithCondition,
    createClass,
    findClass,
    updateClass,
    deleteClassModel,
    countClassByCondition,
}
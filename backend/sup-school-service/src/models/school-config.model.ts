import prisma from '../utils/prisma.utils'
import { SchoolConfigWhereInput, SchoolConfigOrderByWithRelationInput } from '../types/prisma.types'

async function findSchoolConfigWithCondition(condition: SchoolConfigWhereInput, order: SchoolConfigOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.school_config.count(),
        prisma.school_config.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findSchoolConfig(condition: SchoolConfigWhereInput): Promise<any> {
    return prisma.school_config.findFirst({
        where: condition
    })
}

export {
    findSchoolConfigWithCondition,
    findSchoolConfig
}
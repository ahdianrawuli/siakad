import prisma from '../utils/prisma.utils'
import {
    StudentRegistrationHistoryUncheckedCreateInput,
    StudentRegistrationHistoryOrderByWithRelationInput,
    StudentRegistrationHistoryWhereInput,
    StudentRegistrationHistoryInclude,
} from '../types/prisma.types'

async function findRegistrationsHistoriesWithCondition(
    condition: StudentRegistrationHistoryWhereInput,
    order: StudentRegistrationHistoryOrderByWithRelationInput,
    include: StudentRegistrationHistoryInclude,
    pagination = { take: 9, skip: 0 }
): Promise<any> {
    return await prisma.studentRegistrationHistory.findMany({
        where: condition,
        take: pagination.take,
        skip: pagination.skip,
        orderBy: order,
        include
    })
}

async function findStudentRegistrationHistorysWithCondition(condition: StudentRegistrationHistoryWhereInput,): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.studentRegistrationHistory.count(),
        prisma.studentRegistrationHistory.findMany({
            where: condition,
        })
    ])
}

async function findStudentRegistrationHistory(condition: StudentRegistrationHistoryWhereInput): Promise<any> {
    return prisma.studentRegistrationHistory.findFirst({
        where: condition
    })
}

async function createStudentRegistrationHistory(payload: StudentRegistrationHistoryUncheckedCreateInput) {
    return prisma.studentRegistrationHistory.create({
        data: payload
    })
}

export {
    findRegistrationsHistoriesWithCondition,
    findStudentRegistrationHistorysWithCondition,
    createStudentRegistrationHistory,
    findStudentRegistrationHistory,
}
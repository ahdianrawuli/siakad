import {
    PpdbInclude,
    PpdbOrderByWithRelationInput,
    PpdbUncheckedCreateInput,
    PpdbUncheckedUpdateInput,
    PpdbWhereInput,
    PpdbWhereUniqueInput,
    PpdbPeriodWhereInput,
    PpdbPeriodInclude,
    PpdbPeriodUncheckedCreateInput,
    PpdbPeriodUncheckedUpdateInput,
    PpdbPeriodWhereUniqueInput
} from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findPpdbsWithCondition(condition: PpdbWhereInput, order: PpdbOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: PpdbInclude): Promise<[number, any[]]> {
    const defaultInclude: PpdbInclude = {
        periods: {
            orderBy: {
                start_period: 'asc'
            }
        }
    }

    return await Promise.all([
        prisma.ppdb.count(),
        prisma.ppdb.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include: include ?? defaultInclude,
        })
    ])
}

async function findPpdb(condition: PpdbWhereInput, include?: PpdbInclude): Promise<any> {
    const defaultInclude: PpdbInclude = {
        periods: {
            orderBy: {
                start_period: 'asc'
            }
        }
    }

    return prisma.ppdb.findFirst({
        where: condition,
        include: include ?? defaultInclude,
    })
}

async function createPpdb(payload: PpdbUncheckedCreateInput) {
    return prisma.ppdb.create({
        data: payload
    })
}

async function updatePpdb(payload: PpdbUncheckedUpdateInput, condition: PpdbWhereUniqueInput) {
    return prisma.ppdb.update({
        where: condition,
        data: payload
    })
}

async function updatePpdbMany(payload: PpdbUncheckedUpdateInput, condition: PpdbWhereInput) {
    return prisma.ppdb.updateMany({
        where: condition,
        data: payload
    })
}

async function deletePpdbModel(id: string) {
    return prisma.ppdb.delete({
        where: {
            id
        }
    })
}

async function findPpdbPeriod(condition: PpdbPeriodWhereInput, include?: PpdbPeriodInclude): Promise<any> {
    return prisma.ppdb_period.findFirst({
        where: condition,
        include
    })
}

async function createPpdbPeriod(payload: PpdbPeriodUncheckedCreateInput) {
    return prisma.ppdb_period.create({
        data: payload
    })
}

async function updatePpdbPeriod(payload: PpdbPeriodUncheckedUpdateInput, condition: PpdbPeriodWhereUniqueInput) {
    return prisma.ppdb_period.update({
        where: condition,
        data: payload
    })
}

export {
    findPpdbsWithCondition,
    createPpdb,
    findPpdb,
    updatePpdb,
    updatePpdbMany,
    deletePpdbModel,
    findPpdbPeriod,
    createPpdbPeriod,
    updatePpdbPeriod,
}
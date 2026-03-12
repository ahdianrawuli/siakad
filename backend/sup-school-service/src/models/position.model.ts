import prisma from '../utils/prisma.utils'
import {
    PositionWhereInput,
    PositionCreateInput,
    PositionOrderByWithRelationInput,
    PositionUpdateUncheckedInput,
    PositionWhereUniqueInput,
} from '../types/prisma.types'

async function findPositionsWithCondition(condition: PositionWhereInput, order: PositionOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.position.count(),
        prisma.position.findMany({
            select: {
                id: true,
                position: true
            },
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function createPosition(payload: PositionCreateInput): Promise<any> {
    return prisma.position.create({
        data: payload
    });
}

async function findPosition(condition: PositionWhereInput): Promise<any> {
    return prisma.position.findFirst({
        where: condition,
    })
}

async function updatePosition(payload: PositionUpdateUncheckedInput, condition: PositionWhereUniqueInput) {
    return prisma.position.update({
        where: condition,
        data: payload
    })
}

async function countStaffPerPosition(school_id?: string) {
    const result = await prisma.position.findMany({
        where: { school_id },
        select: {
            id: true,
            position: true,
            school_id: true,
            _count: {
                select: { staffs: true },
            },
        },
        orderBy: {
            position: 'asc',
        },
    })

    return result.map(item => ({
        position: item.position,
        total_staff: item._count.staffs,
    }))
}

export {
    findPositionsWithCondition,
    createPosition,
    findPosition,
    updatePosition,
    countStaffPerPosition
}
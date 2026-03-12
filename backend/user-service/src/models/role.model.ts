import prisma from '../utils/prisma.utils'
import { RoleUncheckedCreateInput, RoleOrderByWithRelationInput, RoleWhereInput, RoleUncheckedUpdateInput, RoleWhereUniqueInput } from '../types/prisma.types'

async function findRolesWithCondition(condition: RoleWhereInput, order: RoleOrderByWithRelationInput, pagination = {take: 10, skip: 0}): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.role.count(),
        prisma.role.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order
        })
    ])
}

async function findRole(condition: RoleWhereInput): Promise<any> {
    return prisma.role.findFirst({
        where: condition
    })
}

async function createRole(payload: RoleUncheckedCreateInput) {
    return prisma.role.create({
        data: payload
    })
}

async function updateRole(payload: RoleUncheckedUpdateInput, condition: RoleWhereUniqueInput) {
    return prisma.role.update({
        where: condition,
        data: payload
    })
}

export {
    findRolesWithCondition,
    createRole,
    findRole,
    updateRole,
}
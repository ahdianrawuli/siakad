import { RolePermissionCreateManyInput, RolePermissionWhereInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function createMany(payload: RolePermissionCreateManyInput[]) {
    return prisma.rolePermission.createMany({
        data: payload
    })
}

async function deleteMany(condition: RolePermissionWhereInput) {
    return prisma.rolePermission.deleteMany({
        where: condition
    })
}

async function getUserPermission(role_id: number) {
    return prisma.rolePermission.findMany({
        where: {
            role_id
        },
        select: {
            menu_id: true,
            menu: {
                select: {
                    name: true
                }
            },
            action: true,
        }
    })
}

export {
    createMany,
    deleteMany,
    getUserPermission,
}
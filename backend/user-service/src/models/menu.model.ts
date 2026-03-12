import prisma from '../utils/prisma.utils'
import { MenuUncheckedCreateInput, MenuOrderByWithRelationInput, MenuWhereInput, MenuUncheckedUpdateInput, MenuWhereUniqueInput, MenuInclude } from '../types/prisma.types'

async function findMenusWithCondition(condition: MenuWhereInput, order: MenuOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.menu.count(),
        prisma.menu.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order
        })
    ])
}

async function findMenu(condition: MenuWhereInput): Promise<any> {
    return prisma.menu.findFirst({
        where: condition
    })
}

async function findMenus(condition: MenuWhereInput): Promise<any> {
    return prisma.menu.findMany({
        where: condition,
        orderBy: {
            order: 'asc'
        }
    })
}

async function createMenu(payload: MenuUncheckedCreateInput) {
    return prisma.menu.create({
        data: payload
    })
}

async function updateMenu(payload: MenuUncheckedUpdateInput, condition: MenuWhereUniqueInput) {
    return prisma.menu.update({
        where: condition,
        data: payload
    })
}

async function findMenusWithPermission(condition: MenuWhereInput, roleId: number): Promise<any> {
    return prisma.menu.findMany({
        where: condition,
        orderBy: { order: 'asc' },
        select: {
            id: true,
            name: true,
            icon: true,
            order: true,
            status: true,
            alias: true,
            url: true,
            permission: {
                where: { role_id: roleId },
                select: {
                    role_id: true,
                    action: true
                }
            }
        }
    });
}

export {
    findMenusWithCondition,
    createMenu,
    findMenu,
    updateMenu,
    findMenus,
    findMenusWithPermission
}
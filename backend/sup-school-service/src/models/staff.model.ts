import { StaffInclude, StaffOrderByWithRelationInput, StaffSelect, StaffUncheckedCreateInput, StaffUncheckedUpdateInput, StaffWhereInput, StaffWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findStaffsWithCondition(condition: StaffWhereInput, order: StaffOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.staff.count(),
        prisma.staff.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include: {
                position: {
                    select: {
                        position: true
                    }
                }
            }
        })
    ])
}

async function findStaff(condition: StaffWhereInput, include?: StaffInclude): Promise<any> {
    return prisma.staff.findFirst({
        where: condition,
        include,
    })
}

async function createStaff(payload: StaffUncheckedCreateInput) {
    return prisma.staff.create({
        data: payload
    })
}

async function updateStaff(payload: any, condition: StaffWhereUniqueInput) {
    return prisma.staff.update({
        where: condition,
        data: payload
    })
}

async function deletedStaff(payload: any) {
    return prisma.staff.delete({
        where: payload
    })
}

async function countStaffByCondition(condition: StaffWhereInput): Promise<any> {
    return prisma.staff.count({
        where: condition,
    })
}

export {
    findStaffsWithCondition,
    createStaff,
    findStaff,
    updateStaff,
    deletedStaff,
    countStaffByCondition,
}
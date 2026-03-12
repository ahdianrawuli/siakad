import { SchoolFacilityInclude, SchoolFacilityOrderByWithRelationInput, SchoolFacilityUncheckedCreateInput, SchoolFacilityUncheckedUpdateInput, SchoolFacilityWhereInput, SchoolFacilityWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findSchoolFacilitysWithCondition(condition: SchoolFacilityWhereInput, order: SchoolFacilityOrderByWithRelationInput, pagination = {take: 10, skip: 0}): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.school_facility.count(),
        prisma.school_facility.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order
        })
    ])
}

async function findSchoolFacility(condition: SchoolFacilityWhereInput, include?: SchoolFacilityInclude): Promise<any> {
    return prisma.school_facility.findFirst({
        where: condition,
        include,
    })
}

async function createSchoolFacility(payload: SchoolFacilityUncheckedCreateInput) {
    return prisma.school_facility.create({
        data: payload
    })
}

async function updateSchoolFacility(payload: SchoolFacilityUncheckedUpdateInput, condition: SchoolFacilityWhereUniqueInput) {
    return prisma.school_facility.update({
        where: condition,
        data: payload
    })
}

async function deleteSchoolFacilityModel(id: number) {
    return prisma.school_facility.delete({
        where: {
            id
        }
    })
}

export {
    findSchoolFacilitysWithCondition,
    createSchoolFacility,
    findSchoolFacility,
    updateSchoolFacility,
    deleteSchoolFacilityModel,
}
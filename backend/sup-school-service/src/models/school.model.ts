import { FoundationInclude, FoundationOrderByWithRelationInput, FoundationWhereInput, SchoolInclude, SchoolOrderByWithRelationInput, SchoolUncheckedCreateInput, SchoolUncheckedUpdateInput, SchoolWhereInput, SchoolWhereUniqueInput } from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findSchoolsWithCondition(condition: SchoolWhereInput, order: SchoolOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.school_mast.count(),
        prisma.school_mast.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include: {
                foundation: {
                    select: {
                        id: true,
                        name: true,
                    }
                }
            }
        })
    ])
}

async function findSchool(condition: SchoolWhereInput, include?: SchoolInclude): Promise<any> {
    return prisma.school_mast.findFirst({
        where: condition,
        include,
    })
}

async function createSchool(payload: SchoolUncheckedCreateInput) {
    return prisma.school_mast.create({
        data: payload
    })
}

async function updateSchool(payload: SchoolUncheckedUpdateInput, condition: SchoolWhereUniqueInput) {
    return prisma.school_mast.update({
        where: condition,
        data: payload
    })
}

async function deleteSchoolModel(id: string) {
    return prisma.school_mast.delete({
        where: {
            id
        }
    })
}

async function findFoundationById(foundation_id: string, include?: FoundationInclude): Promise<any> {
    return prisma.foundation.findFirst({
        where: {
            id: foundation_id
        },
        include,
    })
}

export {
    findSchoolsWithCondition,
    createSchool,
    findSchool,
    updateSchool,
    deleteSchoolModel,
    findFoundationById,
}
import { district, PrismaClient } from "../generated/client";
import { districtWhereInput, districtOrderByWithRelationInput } from "../types/prisma.types"

const prisma = new PrismaClient();

async function getAllDistricts(condition: districtWhereInput, order: districtOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.district.count(),
        prisma.district.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findDistrict(condition: districtWhereInput): Promise<any> {
    return prisma.district.findFirst({
        where: condition
    })
}

async function findDistricts(condition: districtWhereInput): Promise<any> {
    return prisma.district.findMany({
        where: condition,
        orderBy: {
            name: 'asc'
        }
    })
}

export {
    getAllDistricts,
    findDistrict,
    findDistricts
}
import { PrismaClient } from "../generated/client";
import { provinceWhereInput, provinceOrderByWithRelationInput } from "../types/prisma.types"

const prisma = new PrismaClient();

async function getAllProvinces(condition: provinceWhereInput, order: provinceOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.province.count(),
        prisma.province.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findProvince(condition: provinceWhereInput): Promise<any> {
    return prisma.province.findFirst({
        where: condition
    })
}

export {
    getAllProvinces,
    findProvince
}
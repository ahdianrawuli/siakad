import { village, PrismaClient } from "../generated/client";
import { villageWhereInput, villageOrderByWithRelationInput } from "../types/prisma.types"

const prisma = new PrismaClient();

async function getAllVillages(condition: villageWhereInput, order: villageOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.village.count(),
        prisma.village.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findVillage(condition: villageWhereInput): Promise<any> {
    return prisma.village.findFirst({
        where: condition
    })
}

async function findVillages(condition: villageWhereInput): Promise<any> {
    return prisma.village.findMany({
        where: condition,
        orderBy: {
            name: 'asc'
        }
    })
}

export {
    getAllVillages,
    findVillage,
    findVillages
}
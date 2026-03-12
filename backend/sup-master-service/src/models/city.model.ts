import { city, PrismaClient } from "../generated/client";
import { cityWhereInput, cityOrderByWithRelationInput } from "../types/prisma.types"

const prisma = new PrismaClient();

async function getAllCities(condition: cityWhereInput, order: cityOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.city.count(),
        prisma.city.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findCity(condition: cityWhereInput): Promise<any> {
    return prisma.city.findFirst({
        where: condition
    })
}

async function findCities(condition: cityWhereInput): Promise<any> {
    return prisma.city.findMany({
        where: condition,
        orderBy: {
            name: 'asc'
        }
    })
}

export {
    getAllCities,
    findCity,
    findCities
}
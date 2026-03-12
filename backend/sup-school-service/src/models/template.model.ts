import prisma from '../utils/prisma.utils'
import { TemplateSelect, TemplateWhereInput, TemplateUpdateInput, TemplateOrderByWithRelationInput, TemplateUncheckedUpdateInput, TemplateWhereUniqueInput } from '../types/prisma.types'

async function findTemplatesWithCondition(condition: TemplateWhereInput, order: TemplateOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.template.count(),
        prisma.template.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
        })
    ])
}

async function findTemplate(condition: TemplateWhereInput): Promise<any> {
    return prisma.template.findFirst({
        where: condition,
    })
}

async function updateTemplate(payload: TemplateUncheckedUpdateInput, condition: TemplateWhereUniqueInput) {
    return prisma.template.update({
        where: condition,
        data: payload
    })
}


export {
    findTemplatesWithCondition,
    findTemplate,
    updateTemplate
}
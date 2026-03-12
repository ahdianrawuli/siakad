import {
    ParentCreateInput,
    ParentWhereInput,
    ParentGroupByOutputType,
    ParentScalarFieldEnum,
    StudentGuardianInclude,
    StudentGuardianWhereInput,
    StudentGuardianOrderByWithRelationInput,
} from "../types/prisma.types";
import prisma from "../utils/prisma.utils";

async function findParentssWithCondition(condition: StudentGuardianWhereInput, order: StudentGuardianOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: StudentGuardianInclude): Promise<[number, any[]]> {
    const defaultOrder: StudentGuardianOrderByWithRelationInput = { relationship: 'asc' }

    const finalOrder = Array.isArray(order) ? [...order, defaultOrder] : [order, defaultOrder]
    
    return await Promise.all([
        prisma.studentGuardian.count({
            where: condition
        }),
        prisma.studentGuardian.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: finalOrder,
            include
        })
    ])
}

async function createStudentParent(payload: ParentCreateInput): Promise<any> {
    return prisma.parent.create({
        data: payload
    })
}

async function groupByParentField(
    fields: ParentScalarFieldEnum[],
    condition: ParentWhereInput = {}
): Promise<ParentGroupByOutputType[]> {
    const result = await (prisma.parent.groupBy as any)({
        by: fields,
        where: condition,
        _count: {
            _all: true
        }
    });

    return result as ParentGroupByOutputType[];
}

export {
    findParentssWithCondition,
    createStudentParent,
    groupByParentField,
}
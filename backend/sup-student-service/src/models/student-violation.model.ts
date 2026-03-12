import prisma from '../utils/prisma.utils'
import {
    ViolationMasterUncheckedCreateInput,
    ViolationMasterOrderByWithRelationInput,
    ViolationMasterWhereInput,
    ViolationMasterUncheckedUpdateInput,
    ViolationMasterWhereUniqueInput,
    ViolationMasterInclude,
    StudentViolationUncheckedCreateInput,
    StudentViolationOrderByWithRelationInput,
    StudentViolationWhereInput,
    StudentViolationUncheckedUpdateInput,
    StudentViolationWhereUniqueInput,
    StudentViolationInclude,
} from '../types/prisma.types'

async function findViolationMastersWithCondition(condition: ViolationMasterWhereInput, order: ViolationMasterOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: ViolationMasterInclude): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.violationMaster.count({
            where: condition
        }),
        prisma.violationMaster.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include
        })
    ])
}

async function findViolationMaster(condition: ViolationMasterWhereInput, include?: ViolationMasterInclude): Promise<any> {
    return prisma.violationMaster.findFirst({
        where: condition,
        include,
    })
}

async function storeViolationMaster(payload: ViolationMasterUncheckedCreateInput) {
    return prisma.violationMaster.create({
        data: payload
    })
}

async function updateViolationMaster(payload: ViolationMasterUncheckedUpdateInput, condition: ViolationMasterWhereUniqueInput) {
    return prisma.violationMaster.update({
        where: condition,
        data: payload
    })
}

// STUDENT VIOLATION
async function findStudentViolationsWithCondition(condition: StudentViolationWhereInput, order: StudentViolationOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: StudentViolationInclude): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.studentViolation.count({
            where: condition
        }),
        prisma.studentViolation.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include
        })
    ])
}

async function findStudentViolation(condition: StudentViolationWhereInput, include?: StudentViolationInclude): Promise<any> {
    return prisma.studentViolation.findFirst({
        where: condition,
        include,
    })
}

async function storeStudentViolation(payload: StudentViolationUncheckedCreateInput) {
    return prisma.studentViolation.create({
        data: payload
    })
}

async function updateStudentViolation(payload: StudentViolationUncheckedUpdateInput, condition: StudentViolationWhereUniqueInput) {
    return prisma.studentViolation.update({
        where: condition,
        data: payload
    })
}

export {
    findViolationMastersWithCondition,
    storeViolationMaster,
    findViolationMaster,
    updateViolationMaster,
    findStudentViolationsWithCondition,
    storeStudentViolation,
    findStudentViolation,
    updateStudentViolation,
}
import prisma from '../utils/prisma.utils'
import {
    StudentUncheckedCreateInput,
    StudentOrderByWithRelationInput,
    StudentWhereInput,
    StudentUncheckedUpdateInput,
    StudentWhereUniqueInput,
    StudentClassUncheckedCreateInput,
    StudentClassWhereUniqueInput,
    StudentInclude,
    StudentClassUncheckedUpdateInput,
    StudentClassWhereInput,
    StudentGroupByOutputType,
    StudentScalarFieldEnum,
    ParentUncheckedCreateInput,
    StudentGuardianUncheckedCreateInput,
    StudentGuardianWhereInput,
    StudentGuardianInclude,
    ParentWhereUniqueInput
} from '../types/prisma.types'

async function findStudentsWithCondition(condition: StudentWhereInput, order: StudentOrderByWithRelationInput, pagination = { take: 10, skip: 0 }, include?: StudentInclude): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.student.count({
            where: condition
        }),
        prisma.student.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order,
            include
        })
    ])
}

async function findAllStudentsWithCondition(condition: StudentWhereInput, order?: StudentOrderByWithRelationInput, include?: StudentInclude): Promise<any[]> {
    return prisma.student.findMany({
        where: condition,
        orderBy: order,
        include
    })
}

async function countStudentWithCondition(condition: StudentClassWhereInput): Promise<any> {
    return prisma.studentClass.count({
        where: condition
    })
}

async function countStudentsWithCondition(condition: StudentWhereInput): Promise<any> {
    return prisma.student.count({
        where: condition,
    })
}

async function findStudent(condition: StudentWhereInput, include?: StudentInclude): Promise<any> {
    return prisma.student.findFirst({
        where: condition,
        include,
    })
}

async function createStudent(payload: StudentUncheckedCreateInput) {
    return prisma.student.create({
        data: payload
    })
}

async function updateStudent(payload: StudentUncheckedUpdateInput, condition: StudentWhereUniqueInput) {
    return prisma.student.update({
        where: condition,
        data: payload
    })
}

async function createStudentClass(payload: StudentClassUncheckedCreateInput) {
    return prisma.studentClass.create({
        data: payload
    })
}

async function updateStudentClass(payload: StudentClassUncheckedUpdateInput, condition: StudentClassWhereUniqueInput) {
    return prisma.studentClass.update({
        data: payload,
        where: condition
    })
}

async function updateManyStudentClass(payload: StudentClassUncheckedUpdateInput, condition: StudentClassWhereInput) {
    return prisma.studentClass.updateMany({
        data: payload,
        where: condition
    })
}

async function findStudentsClassWithCondition(condition: StudentClassWhereInput): Promise<any[]> {
    return prisma.studentClass.findMany({
        where: condition,
    })
}

// Student Guardian
async function createGuardian(payload: ParentUncheckedCreateInput): Promise<any> {
    return prisma.parent.create({
        select: {
            id: true,
        },
        data: payload
    })
}

async function updateGuardian(payload: ParentUncheckedCreateInput, condition: ParentWhereUniqueInput): Promise<any> {
    return prisma.parent.update({
        data: payload,
        where: condition,
    })
}

async function createStudentGuardian(payload: StudentGuardianUncheckedCreateInput): Promise<any> {
    return prisma.studentGuardian.create({
        data: payload
    })
}

async function findStudentParent(condition: StudentGuardianWhereInput, include?: StudentGuardianInclude): Promise<any> {
    return prisma.studentGuardian.findFirst({
        where: condition,
        include,
    })
}

async function groupByField(
    fields: StudentScalarFieldEnum[],
    condition: StudentWhereInput = {}
): Promise<StudentGroupByOutputType[]> {
    const result = await (prisma.student.groupBy as any)({
        by: fields,
        where: condition,
        _count: {
            _all: true
        }
    });

    return result as StudentGroupByOutputType[];
}

export {
    findStudentsWithCondition,
    findAllStudentsWithCondition,
    createStudent,
    findStudent,
    updateStudent,
    createStudentClass,
    updateStudentClass,
    findStudentsClassWithCondition,
    updateManyStudentClass,
    createGuardian,
    updateGuardian,
    createStudentGuardian,
    findStudentParent,
    countStudentWithCondition,
    countStudentsWithCondition,
    groupByField,
}
import prisma from '../utils/prisma.utils'
import {
    StudentDocumentUncheckedCreateInput,
    StudentDocumentOrderByWithRelationInput,
    StudentDocumentWhereUniqueInput,
    StudentDocumentWhereInput,
    StudentDocumentUncheckedUpdateInput
} from '../types/prisma.types'

async function findStudentDocumentsWithCondition(condition: StudentDocumentWhereInput,): Promise<any> {
    return prisma.studentDocument.findMany({
        where: condition,
    })
}

async function findStudentDocument(condition: StudentDocumentWhereInput): Promise<any> {
    return prisma.studentDocument.findFirst({
        where: condition
    })
}

async function createStudentDocument(payload: StudentDocumentUncheckedCreateInput) {
    return prisma.studentDocument.create({
        data: payload
    })
}

async function updateStudentDocument(payload: StudentDocumentUncheckedUpdateInput, condition: StudentDocumentWhereUniqueInput) {
    return prisma.studentDocument.update({
        where: condition,
        data: payload
    })
}

export {
    findStudentDocumentsWithCondition,
    findStudentDocument,
    createStudentDocument,
    updateStudentDocument
}
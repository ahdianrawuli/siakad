import { PaymentTypeEnum } from '../generated/client'
import {
    InvoiceOrderByWithRelationInput,
    InvoiceUncheckedCreateInput,
    InvoiceUncheckedUpdateInput,
    InvoiceWhereInput,
    InvoiceWhereUniqueInput,
    InvoiceInclude,
    PaymentHistoryUncheckedCreateInput,
    PaymentProofUncheckedCreateInput
} from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

async function findInvoicesWithCondition(condition: InvoiceWhereInput, order: InvoiceOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
    return await Promise.all([
        prisma.invoices.count(),
        prisma.invoices.findMany({
            where: condition,
            take: pagination.take,
            skip: pagination.skip,
            orderBy: order
        })
    ])
}

async function findInvoicesByStudentIdsCondition(student_ids: string[], condition: InvoiceWhereInput, include?: InvoiceInclude): Promise<any[]> {
    return prisma.invoices.findMany({
        where: {
            student_id: {
                in: student_ids
            },
            ...condition
        },
        include
    })
}   

async function findInvoice(condition: InvoiceWhereInput, include?: InvoiceInclude): Promise<any> {
    return prisma.invoices.findFirst({
        where: condition,
        include
    })
}

async function createInvoice(payload: InvoiceUncheckedCreateInput) {
    return prisma.invoices.create({
        data: payload
    })
}

async function updateInvoice(payload: InvoiceUncheckedUpdateInput, condition: InvoiceWhereUniqueInput) {
    return prisma.invoices.update({
        where: condition,
        data: payload
    })
}

async function createPaymentHistory(payload: PaymentHistoryUncheckedCreateInput): Promise<any> {
    const { id, ...rest } = payload;
    return prisma.payment_histories.create({
        data: payload
    })
}

async function createPaymentProof(payload: PaymentProofUncheckedCreateInput): Promise<any> {
    return prisma.payment_proof.create({
        data: payload
    })
}

async function paymentTypeDetail(id: string): Promise<any> {
    return prisma.payment_types.findFirst({
        where: {
            id
        }
    })
}

async function findPaymentType(school_id: string, type: PaymentTypeEnum): Promise<any> {
    return prisma.payment_types.findFirst({
        where: {
            school_id,
            type
        }
    })
}

export {
    findInvoicesWithCondition,
    findInvoicesByStudentIdsCondition,
    createInvoice,
    findInvoice,
    updateInvoice,
    createPaymentHistory,
    createPaymentProof,
    paymentTypeDetail,
    findPaymentType,
}
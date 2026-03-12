import {
    SppFeeOrderByWithRelationInput,
    SppFeeUncheckedCreateInput,
    SppFeeUncheckedUpdateInput,
    SppFeeWhereInput,
    SppFeeWhereUniqueInput,
    SppFeeInclude,
    PrismaTransaction,
    SppBillUncheckedCreateInput,
    SppBillUncheckedUpdateInput,
    SppBillWhereInput,
    SppBillInclude,
} from '../types/prisma.types'
import prisma from '../utils/prisma.utils'

class SppModel {
    async findSppFeesWithCondition(condition: SppFeeWhereInput, order: SppFeeOrderByWithRelationInput, pagination = { take: 10, skip: 0 }): Promise<[number, any[]]> {
        return await Promise.all([
            prisma.spp_fees.count(),
            prisma.spp_fees.findMany({
                where: condition,
                take: pagination.take,
                skip: pagination.skip,
                orderBy: order
            })
        ])
    }

    async getSppFee(condition: SppFeeWhereInput, include?: SppFeeInclude, tx?: PrismaTransaction): Promise<any> {
        const client = tx || prisma
        return client.spp_fees.findMany({
            where: condition,
            include
        })
    }

    async findSppFee(condition: SppFeeWhereInput, include?: SppFeeInclude, tx?: PrismaTransaction): Promise<any> {
        const client = tx || prisma
        return client.spp_fees.findFirst({
            where: condition,
            include
        })
    }

    async createOrUpdateSppFee(payload: SppFeeUncheckedCreateInput, tx?: PrismaTransaction) {
        const client = tx || prisma
        const existSppFee = await this.findSppFee({
            school_id: payload.school_id,
            academic_year: payload.academic_year,
            grade: payload.grade,
            program_study: payload.program_study,
        })

        if (existSppFee) {
            return this.updateSppFee(payload as SppFeeUncheckedUpdateInput, {
                id: existSppFee.id
            })
        } else {
            return client.spp_fees.create({
                data: payload
            })
        }
    }

    async updateSppFee(payload: SppFeeUncheckedUpdateInput, condition: SppFeeWhereUniqueInput, tx?: PrismaTransaction) {
        const client = tx || prisma
        return client.spp_fees.update({
            where: condition,
            data: payload
        })
    }

    async createStudentSppBill(payload: SppBillUncheckedCreateInput[]) {
        return prisma.spp_bills.createMany({
            data: payload
        })
    }

    async findSppBillById(id: string) {
        return prisma.spp_bills.findFirst({
            where: {
                id
            }
        })
    }

    async updateSppBillById(id: string, data: SppBillUncheckedUpdateInput) {
        return prisma.spp_bills.update({
            where: {
                id
            },
            data
        })
    }

    async getSppBill(condition: SppBillWhereInput, include?: SppBillInclude): Promise<any> {
        return prisma.spp_bills.findMany({
            where: condition,
            include,
            orderBy: [
                { year: 'asc' },
                { month: 'asc' },
            ]
        })
    }
}


export default new SppModel()
import { SppBillStatus, SppFeeStatus } from "../generated/client";
import { createPaymentProof } from "../models/invoice.model";
import SppModel from "../models/spp.model";
import { UserData } from "../types/app.types";
import { ServerErrorMessage } from "../types/const/error.const";
import { SppBillUncheckedCreateInput, SppBillWhereInput, SppFeeWhereInput } from "../types/prisma.types";
import HttpError from "../utils/error-handler.utils";
import { uploadPaymentProof } from "../utils/file.utils";
import { generateOrderBy, generatePagination, generateTotalPage } from "../utils/general.utils";
import prisma from "../utils/prisma.utils";
import { ApproveSppFeeSchema, CreateSppFeeSchema, GetListSppByStudent, GetListSppFeeByAcademicYearSchema, PaySppBillSchema, SppFeeItemsSchema } from "../validations/spp.schema";
import { getStudentByGradeAndProgramStudy } from "./api-client/student.client";
import moment from "moment";


class SppService {
    async getListSppFeeByAcademicYear(params: GetListSppFeeByAcademicYearSchema, school_id: string): Promise<any> {
        const {
            page,
            limit,
            academic_year,
            search,
            sort,
            grade,
        } = params

        const pagination = generatePagination(page, limit)

        const qSort = generateOrderBy(sort)

        const where: SppFeeWhereInput = {
            academic_year,
            ...(search && {
                OR: [
                    {
                        program_study: {
                            contains: search,
                            mode: 'insensitive'
                        },
                    }
                ]
            }),
            ...(grade && { grade }),
            school_id,
        };

        let [count, sppFees] = await SppModel.findSppFeesWithCondition(where, qSort, pagination)

        const items = (sppFees || []).map((sppFee) => ({
            ...sppFee,
            created_by: sppFee.created_by,
        }));

        return {
            item: items,
            meta: {
                page: Number(page),
                limit: Number(limit),
                total_page: generateTotalPage(count, Number(limit) || 10),
                total_items: count,
            }
        }
    }

    async createSppFee(payload: CreateSppFeeSchema, user_data: UserData): Promise<any> {
        const {
            school_id,
            academic_year,
            items,
        } = payload

        try {
            if (items?.length > 0) {
                items.forEach(async (item: SppFeeItemsSchema) => {
                    await prisma.$transaction(async (tx) => {
                        await SppModel.createOrUpdateSppFee({
                            school_id,
                            academic_year,
                            grade: item.grade,
                            program_study: item.program_study,
                            status: SppFeeStatus.DRAFT,
                            fee: item.fee,
                            created_by: user_data.user_id,
                        }, tx)
                    })
                })
            }
        } catch (error) {
            console.error('Error when insert SPP Fee', error)
            throw new HttpError(ServerErrorMessage, 500)
        }

        return payload
    }

    async validateSppFee(payload: ApproveSppFeeSchema, user_id: string): Promise<any> {
        const {
            school_id,
            academic_year,
        } = payload

        const existSppFee = await SppModel.getSppFee({ school_id, academic_year })
        if (existSppFee?.length < 1) {
            throw new HttpError('Pengaturan SPP tidak ditemukan.', 400)
        }

        existSppFee.forEach(async (spp: any) => {
            const listStudent = await getStudentByGradeAndProgramStudy(school_id, spp.grade, spp?.program_study || undefined)
            if (listStudent.length > 0) {
                await this._populateSppBillOnGrade(listStudent, spp)
            }
        })

        return payload
    }

    async _populateSppBillOnGrade(students: any, spp_info: any): Promise<any> {
        students.forEach(async (student: any) => {
            const studentSppBillPayload = this._buildStudentSppBillPayload(student, spp_info)
            await SppModel.createStudentSppBill(studentSppBillPayload)
        })
    }

    _buildStudentSppBillPayload(student_info: any, spp_info: any): SppBillUncheckedCreateInput[] {
        let studentSppBill: SppBillUncheckedCreateInput[] = []

        const academicYear = spp_info.academic_year;
        const startMonth = 7
        const startYear = Number(academicYear.split("/")[0])
        const totalMonths = 12
        console.log(startYear)
        const startDate = moment(`${startYear}-${startMonth}-01`).toISOString()
        for (let i = 0; i < totalMonths; i++) {
            const date = moment(startDate).add(i, 'months')

            studentSppBill.push({
                student_id: student_info.student_id,
                spp_fee_id: spp_info.id,
                month: date.month() + 1,
                year: date.year(),
                amount_due: spp_info.fee,
                due_date: date.startOf('month').add(10, 'days').toDate(),
                status: SppBillStatus.NOT_PAID,
                paid_at: null,
            })
        }

        return studentSppBill
    }

    async pay(payload: PaySppBillSchema): Promise<any> {
        const {
            spp_bill_id,
            payment_date,
            payment_method,
            payment_proof,
            payment_info,
        } = payload

        const sppBill = await SppModel.findSppBillById(spp_bill_id)
        if (!sppBill) throw new HttpError('SPP Siswa tidak ditemukan', 400)

        const paymentDate = payment_date ? moment(payment_date).toISOString() : moment().toISOString()

        await createPaymentProof({
            payment_date: paymentDate,
            payment_method,
            payment_proof,
            ...(payment_info && {
                payment_info
            }),
            spp_bill_id
        })

        const updateSppBill = await SppModel.updateSppBillById(spp_bill_id, {
            status: SppBillStatus.WAITING_VALIDATION,
            paid_at: moment().toISOString(),
        })

        return updateSppBill
    }

    async validate(spp_bill_id: string, user_id: string): Promise<any> {
        const sppBill = await SppModel.findSppBillById(spp_bill_id)
        if (!sppBill) throw new HttpError('SPP Siswa tidak ditemukan', 400)

        const updateSppBill = await SppModel.updateSppBillById(spp_bill_id, {
            status: SppBillStatus.PAID,
            updated_by: user_id,
        })

        return updateSppBill
    }

    async getListSppByStudent(params: GetListSppByStudent): Promise<any> {
        const {
            student_id,
            academic_year,
        } = params

        const where: SppBillWhereInput = {
            student_id,
            spp_fee: {
                academic_year,
            },
        };

        const sppBills = await SppModel.getSppBill(where, {
            spp_fee: {
                select: {
                    academic_year: true,
                    program_study: true,
                    grade: true,
                    fee: true,
                }
            },
            payment_proof: {
                select: {
                    payment_proof: true,
                    payment_method: true,
                    payment_info: true,
                }
            }
        })

        const items = (sppBills || []).map((bill: any) => ({
            spp_bill_id: bill.id,
            academic_year: bill.spp_fee.academic_year,
            grade: bill.spp_fee.grade,
            program_study: bill.spp_fee.program_study,
            periode: moment({ year: bill.year, month: bill.month - 1 }).format('MMMM YYYY'),
            status: this._transformBillStatus(bill.status, bill.due_date),
            paid_at: bill.paid_at,
            payment_proof: bill.payment_proof,
        }));

        return items
    }

    _transformBillStatus(status: SppBillStatus, due_date: string): string {
        switch (status) {
            case SppBillStatus.NOT_PAID: {
                const now = moment().toDate()
                const dueDate = moment(due_date).toDate()
                if (now > dueDate) {
                    return "Jatuh Tempo"
                }
            }
                return "Belum Dibayar";
            case SppBillStatus.PAID:
                return "Lunas";
            case SppBillStatus.WAITING_VALIDATION:
                return "Menunggu validasi pembayaran";
            default:
                return "Belum Dibayar"
        }
    }
}

export default new SppService()
import z from "zod";
import { PaymentMethod } from "../generated/client";

const PaymentMethodEnum = z.nativeEnum(PaymentMethod)

const GetListSppFeeByAcademicYearSchema = z.object({
    page: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 1) : undefined)),
    limit: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    academic_year: z.string(),
    search: z.string().optional(),
    sort: z.string().optional(),
    grade: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 1) : undefined)),
});

type GetListSppFeeByAcademicYearSchema = z.infer<typeof GetListSppFeeByAcademicYearSchema>;

const SppFeeItemsSchema = z.object({
    grade: z.number(),
    program_study: z.string().nullable(),
    fee: z.number().positive(),
})

type SppFeeItemsSchema = z.infer<typeof SppFeeItemsSchema>;

const CreateSppFeeSchema = z.object({
    school_id: z.string(),
    academic_year: z.string(),
    items: z.array(SppFeeItemsSchema)
});

type CreateSppFeeSchema = z.infer<typeof CreateSppFeeSchema>;

const ApproveSppFeeSchema = z.object({
    school_id: z.string(),
    academic_year: z.string(),
});

type ApproveSppFeeSchema = z.infer<typeof ApproveSppFeeSchema>;

const PaySppBillSchema = z.object({
    spp_bill_id: z.string(),
    payment_date: z.string(),
    payment_proof: z.string(),
    payment_method: PaymentMethodEnum,
    payment_info: z.object({
        bank_name: z.string(),
        account_bank_name: z.string(),
        account_bank_number: z.string(),
        nominal_transfer: z.number(),
    }).optional().nullable(),
});

type PaySppBillSchema = z.infer<typeof PaySppBillSchema>;

const ValidatSppPaymentSchema = z.object({
    spp_bill_id: z.string(),
});

type ValidatSppPaymentSchema = z.infer<typeof ValidatSppPaymentSchema>;

const GetListSppByStudent = z.object({
    student_id: z.string(),
    academic_year: z.string(),
});

type GetListSppByStudent = z.infer<typeof GetListSppByStudent>;

export {
    GetListSppFeeByAcademicYearSchema,
    CreateSppFeeSchema,
    SppFeeItemsSchema,
    ApproveSppFeeSchema,
    PaySppBillSchema,
    ValidatSppPaymentSchema,
    GetListSppByStudent,
}
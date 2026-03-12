import z from 'zod'
import { PaymentMethod, PaymentTypeEnum } from '../generated/client';

const PaymentMethodEnum = z.nativeEnum(PaymentMethod)
const PaymentTypeEnums = z.nativeEnum(PaymentTypeEnum)

const GetListSchema = z.object({
    page: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    limit: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    search: z.string().optional(),
    sort: z.string().optional(),
    status: z.string().optional(),
    student_id: z.string().optional(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    student_id: z.string(),
    issue_date: z.string().nullable(),
    due_date: z.string().nullable(),
    total_amount: z.number().positive(),
    payment_type_id: z.string().nullable(),
    description: z.string().nullable(),
    payment_type: z.string().optional(),
    billing_type: z.string().optional()
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
})

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    issue_date: z.string().optional().nullable(),
    due_date: z.string().optional().nullable(),
    total_amount: z.number().positive().optional(),
    payment_type_id: z.string().optional().nullable(),
    description: z.string().optional().nullable(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

const PaySchema = z.object({
    invoice_id: z.string(),
    payment_date: z.string().optional(),
    payment_proof: z.string().optional(),
    payment_method: PaymentMethodEnum.optional(),
    payment_info: z.object({
        bank_name: z.string(),
        account_bank_name: z.string(),
        account_bank_number: z.string(),
        nominal_transfer: z.number(),
    }).optional().nullable(),
});

type PaySchema = z.infer<typeof PaySchema>;

const FindPaymentTypeSchema = z.object({
    school_id: z.string(),
    type: PaymentTypeEnums,
});

type FindPaymentTypeSchema = z.infer<typeof FindPaymentTypeSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    UpdateSchema,
    PaySchema,
    FindPaymentTypeSchema,
}
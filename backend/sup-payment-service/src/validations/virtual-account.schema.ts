import z from 'zod'

const CreateBillingVASchema = z.object({
    billing_type: z.enum(["c", "i", "m", "n", "x", "o"]).default("c"),
    trx_id: z.string().optional(),
    virtual_account: z.string().optional(),
    student_id: z.string(),
    nisn: z.string(),
    amount: z.string().optional().default("0"),
    cust_name: z.string(),
    cust_phone: z.string(),
    cust_email: z.string().optional(),
    desc: z.string().optional(),
    datetime_expired: z.coerce
        .date()
        .optional()
        .refine(
            (val) => !val || val > new Date(),
            { message: "Tanggal expired harus di masa depan" }
        ),
    prefix: z.string().optional(),
    expiry_date: z.string().optional(),
    w_va: z.boolean().default(true).optional(),
})

type CreateBillingVASchema = z.infer<typeof CreateBillingVASchema>

const UpdateBillingVASchema = z.object({
    billing_type: z.enum(["c", "i", "m", "n", "x", "o"]).default("c"),
    trx_id: z.string(),
    amount: z.string().optional(),
    datetime_expired: z.coerce
        .date()
        .optional()
        .refine(
            (val) => !val || val > new Date(),
            { message: "Tanggal expired harus di masa depan" }
        ),
})

type UpdateBillingVASchema = z.infer<typeof UpdateBillingVASchema>  

const InquiryBillingSchema = z.object({
    trx_id: z.string()
})

type InquiryBillingSchema = z.infer<typeof InquiryBillingSchema>

export {
    CreateBillingVASchema,
    UpdateBillingVASchema,
    InquiryBillingSchema
}
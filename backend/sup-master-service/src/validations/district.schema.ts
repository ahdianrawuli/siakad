import z from 'zod'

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
    sort: z.string().optional()
});

type GetListSchema = z.infer<typeof GetListSchema>;

export {
    GetListSchema,
}
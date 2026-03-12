import z from 'zod'
import { ByIdSchema, GlobalGetListSchema } from './global.schema';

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
    academic_year: z.string().optional()
});

type GetListSchema = z.infer<typeof GetListSchema>;

const PeriodsSchema = z.object({
    id: z.string().optional(),
    name: z.string(),
    start_period: z.string(),
    end_period: z.string(),
    price: z.number(),
    admission_test: z.object({
        date: z.string(),
        time: z.string(),
        mode: z.string(),
        location: z.string(),
    })
});

const CreateSchema = z.object({
    school_id: z.string(),
    academic_year: z.string(),
    periods: z.array(PeriodsSchema),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DetailSchema = ByIdSchema;
type DetailSchema = z.infer<typeof DetailSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    academic_year: z.string().optional(),
    periods: z.array(PeriodsSchema),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

const SchoolIdSchema = z.object({
    school_id: z.string()
})

type SchoolIdSchema = z.infer<typeof SchoolIdSchema>

const PpdbIdSchema = z.object({
    id: z.string()
})
type PpdbIdSchema = z.infer<typeof PpdbIdSchema>

export {
    GetListSchema,
    CreateSchema,
    DetailSchema,
    DeleteSchema,
    UpdateSchema,
    SchoolIdSchema,
    PpdbIdSchema
}
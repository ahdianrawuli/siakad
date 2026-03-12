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
    class_grade: z.string().optional(),
    program_study: z.string().optional(),
    flag_active: z.string().optional(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    class_name: z.string(),
    class_grade: z.number().positive(),
    program_study: z.string(),
    academic_year: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const CreateHomeroomSchema = z.object({
    class_id: z.string(),
    teacher_id: z.string(),
});

type CreateHomeroomSchema = z.infer<typeof CreateHomeroomSchema>;

const DetailSchema = ByIdSchema;
type DetailSchema = z.infer<typeof DetailSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    class_name: z.string().optional(),
    class_grade: z.number().positive().optional(),
    program_study: z.string().optional(),
    academic_year: z.string().optional(),
    homeroom_teacher: z.string().optional(),
    status: z.boolean().optional(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

const SchoolIdSchema = z.object({
    school_id: z.string()
})

type SchoolIdSchema = z.infer<typeof SchoolIdSchema>

export {
    GetListSchema,
    CreateSchema,
    CreateHomeroomSchema,
    DetailSchema,
    DeleteSchema,
    UpdateSchema,
    SchoolIdSchema,
}
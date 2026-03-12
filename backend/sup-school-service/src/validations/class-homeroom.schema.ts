import z from 'zod'
import { ByIdSchema, GlobalGetListSchema } from './global.schema';

const GetListSchema = GlobalGetListSchema;

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    class_id: z.string(),
    teacher_id: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DetailSchema = ByIdSchema;
type DetailSchema = z.infer<typeof DetailSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    class_id: z.string(),
    teacher_id: z.string(),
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
    DetailSchema,
    DeleteSchema,
    UpdateSchema,
    SchoolIdSchema,
}
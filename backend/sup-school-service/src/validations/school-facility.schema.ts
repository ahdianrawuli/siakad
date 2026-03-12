import z from 'zod'
import { ByIdSchema, GlobalGetListSchema } from './global.schema';

const GetListSchema = GlobalGetListSchema;

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    name: z.string(),
    image: z.string(),
    description: z.string(),
    order: z.number(),
    school_id: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    name: z.string(),
    image: z.string(),
    description: z.string(),
    order: z.number(),
    school_id: z.string(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    UpdateSchema,
}
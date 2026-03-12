import z from 'zod'

import { ByIdSchema, GlobalGetListSchema } from './global.schema';

const GetListSchema = GlobalGetListSchema;

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    position: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;   

const DetailSchema = ByIdSchema;
type DetailSchema = z.infer<typeof DetailSchema>;

const UpdateSchema = z.object({
    position: z.string(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    CreateSchema,
    DetailSchema,
    UpdateSchema,
}
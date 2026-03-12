import z from 'zod'

import { ByIdSchema, GlobalGetListSchema } from './global.schema';

const GetListSchema = GlobalGetListSchema;

type GetListSchema = z.infer<typeof GetListSchema>;

const DetailSchema = ByIdSchema;
type DetailSchema = z.infer<typeof DetailSchema>;

const DetailByCodeSchema = z.object({
    code: z.string()
})
type DetailByCodeSchema = z.infer<typeof DetailByCodeSchema>;

const UpdateSchema = z.object({
    template: z.string(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    DetailSchema,
    DetailByCodeSchema,
    UpdateSchema,
}
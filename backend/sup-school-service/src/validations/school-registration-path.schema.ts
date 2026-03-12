import z from 'zod'

import { SchoolRegistrationPathStatus } from '../generated/client';

const SchoolRegistrationPathStatusEnum = z.nativeEnum(SchoolRegistrationPathStatus);

const GetListSchema = z.object({
    status: SchoolRegistrationPathStatusEnum.optional(),
    school_id: z.string().optional()
})

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    school_id: z.string(),
    name: z.string(),
    code: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const UpdateSchema = z.object({
    name: z.string(),
    code: z.string(),
    status: SchoolRegistrationPathStatusEnum.optional(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    CreateSchema,
    UpdateSchema,
}
import z from 'zod'

import { SchoolLevel } from '../generated/client';
import { ByIdSchema, GlobalGetListSchema } from './global.schema';

const SchoolLevelEnum = z.nativeEnum(SchoolLevel)

const GetListSchema = GlobalGetListSchema;

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    foundation_id: z.string().optional().nullable(),
    npsn: z.string(),
    school_name: z.string(),
    school_config: z.record(z.any()),
    level: SchoolLevelEnum,
    address: z.string(),
    province: z.string().optional().nullable(),
    city: z.string().optional().nullable(),
    district: z.string().optional().nullable(),
    village: z.string().optional().nullable(),
    postal_code: z.string().optional().nullable(),
    phone_primary: z.string(),
    phone_secondary: z.string().optional().nullable(),
    email: z.string().email(),
    logo: z.string().optional().nullable(),
    available_test_location: z.array(z.any()).optional(),
    registration_path: z.array(z.any()).optional(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    foundation_id: z.string().optional().nullable(),
    npsn: z.string().optional(),
    school_name: z.string().optional(),
    school_config: z.record(z.any()).optional(),
    level: SchoolLevelEnum.optional(),
    address: z.string().optional(),
    province: z.string().optional().nullable(),
    city: z.string().optional().nullable(),
    district: z.string().optional().nullable(),
    village: z.string().optional().nullable(),
    postal_code: z.string().optional().nullable(),
    phone_primary: z.string().optional(),
    phone_secondary: z.string().optional().nullable(),
    email: z.string().email().optional(),
    logo: z.string().optional().nullable(),
    available_test_location: z.array(z.any()).optional(),
    registration_path: z.array(z.any()).optional(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    UpdateSchema,
}
import z from 'zod'
import { Gender, StaffStatus } from '../generated/client';
import { ByIdSchema, GlobalGetListSchema } from './global.schema';

const GenderEnums = z.nativeEnum(Gender)
const GenderEnum = Object.values(Gender) as [string, ...string[]]
const StaffStatusEnum = Object.values(StaffStatus) as [string, ...string[]]
const StaffStatusEnums = z.nativeEnum(StaffStatus)

const GetListSchema = GlobalGetListSchema.extend({
    status: z.string().optional(),
    gender: z.string().optional(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    name: z.string(),
    school_id: z.string(),
    code: z.string().optional(),
    position_id: z.number(),
    role_id: z.number(),
    dob: z.string(),
    gender: z.enum(GenderEnum),
    address: z.string(),
    email: z.string().email(),
    phone_number: z.string(),
    join_date: z.string(),
    sk_no: z.string().nullable(),
    nip: z.string(),
    picture: z.string().optional()
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    name: z.string().optional(),
    position_id: z.number().optional(),
    role_id: z.number().optional(),
    dob: z.string().optional(),
    gender: GenderEnums.optional(),
    address: z.string().optional(),
    email: z.string().email().optional(),
    phone_number: z.string().optional(),
    join_date: z.string().optional(),
    sk_no: z.string().nullable().optional(),
    nip: z.string().optional(),
    picture: z.string().optional(),
    status: StaffStatusEnums.optional()
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    UpdateSchema,
}
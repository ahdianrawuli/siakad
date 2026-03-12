import z from 'zod'
import { EducationLevel, Gender, MaritalStatus, Religion, StaffStatus } from '../generated/client';
import { ByIdSchema, GlobalGetListSchema, JsonOptionalType } from './global.schema';

const GenderEnum = z.nativeEnum(Gender)
const StaffStatusEnum = z.nativeEnum(StaffStatus)
const ReligionEnum = z.nativeEnum(Religion)
const EducationLevelEnum = z.nativeEnum(EducationLevel)
const MaritalStatusEnum = z.nativeEnum(MaritalStatus)

const GetListSchema = GlobalGetListSchema.extend({
    education: z.string().optional(),
    gender: z.string().optional(),
    status: z.string().optional(),
    school: z.string().uuid().optional().nullable(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    nuptk: z.string(),
    nik: z.string(),
    nip: z.string().optional(),
    full_name: z.string(),
    gender: GenderEnum, // Laki-laki / Perempuan
    birth_place: z.string(),
    birth_date: z.coerce.date(),
    religion: ReligionEnum,
    marital_status: MaritalStatusEnum,
    address: z.string(),
    phone: z.string().min(6),
    email: z.string().email(),
    education_level: EducationLevelEnum,
    major: z.string().optional().nullable(),
    employment_status: z.string(),
    join_date: z.coerce.date(),
    teacher_capacity: JsonOptionalType,
    picture: z.string().url().optional().nullable(),
    school_id: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = ByIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const UpdateSchema = z.object({
    nuptk: z.string().optional(),
    nik: z.string().optional(),
    full_name: z.string().optional(),
    gender: GenderEnum.optional(),
    birth_place: z.string().optional(),
    birth_date: z.coerce.date().optional(),
    religion: ReligionEnum.optional(),
    marital_status: MaritalStatusEnum.optional(),
    address: z.string().optional(),
    phone: z.string().min(6).optional(),
    email: z.string().email().optional().nullable(),
    education_level: EducationLevelEnum.optional(),
    major: z.string().optional().nullable(),
    employment_status: z.string().optional(),
    join_date: z.coerce.date().optional(),
    teacher_capacity: JsonOptionalType,
    picture: z.string().url().optional().nullable(),
    status: StaffStatusEnum.optional()
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    UpdateSchema,
}
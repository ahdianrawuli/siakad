import z, { number } from 'zod'
import { Gender, Religion, StudentRegisterStatus, StudentStatus, StudentSourceData, StudentClassStatusEnum, GuardianRelationshipType, Education, SRegSources, ParentIncomeRanges, Occupations } from '../generated/client';
import { BySchoolIdSchema, ParamIdSchema } from './global.schema';

const StudentStatusEnum = [StudentStatus.REGISTERED, StudentStatus.ACTIVE, StudentStatus.GRADUATED, StudentStatus.TRANSFERRED, StudentStatus.DROPPED] as const;
const StudentRegistrationStatusEnum = [
    StudentRegisterStatus.REGISTER,
    StudentRegisterStatus.WAITING_PAYMENT,
    StudentRegisterStatus.WAITING_PAYMENT_VALIDATION,
    StudentRegisterStatus.STUDENT_VALIDATION,
    StudentRegisterStatus.SUCCESS,
    StudentRegisterStatus.CANCELLED
] as const;
const GenderEnum = [Gender.LAKI_LAKI, Gender.PEREMPUAN] as const;
const ReligionEnum = [Religion.BUDDHA, Religion.HINDU, Religion.ISLAM, Religion.KATOLIK, Religion.KONGHUCU, Religion.PROTESTAN] as const;
const StudentClassTypeEnum = z.nativeEnum(StudentClassStatusEnum);
const StudentClassUpdateTypeEnum = [StudentClassStatusEnum.ACTIVE, StudentClassStatusEnum.GRADUATED] as const;
const StudentSourceDataEnum = [StudentSourceData.MANUAL, StudentSourceData.REGISTRATION] as const;
const GuardianStudentRelationshipEnum = [GuardianRelationshipType.FATHER, GuardianRelationshipType.MOTHER, GuardianRelationshipType.SIBLING, GuardianRelationshipType.UNCLE, GuardianRelationshipType.AUNT, GuardianRelationshipType.GRANDFATHER, GuardianRelationshipType.GRANDMOTHER, GuardianRelationshipType.OTHER] as const;
const EducationEnum = [Education.S1, Education.S2, Education.S3, Education.SD, Education.SMA, Education.SMP, Education.D1, Education.D2, Education.D3, Education.D4, Education.TIDAK_SEKOLAH] as const;
const ParentIncomeRangesEnum = [ParentIncomeRanges.BELOW_500K, ParentIncomeRanges.BETWEEN_1M_2M, ParentIncomeRanges.BETWEEN_2M_3M, ParentIncomeRanges.BETWEEN_3M_5M, ParentIncomeRanges.BETWEEN_500K_1M, ParentIncomeRanges.ABOVE_5M] as const;
const OccupationsEnum = [Occupations.BURUH_PABRIK, Occupations.DOKTER, Occupations.GURU, Occupations.IBU_RUMAH_TANGGA, Occupations.LAINNYA, Occupations.NELAYAN, Occupations.PARUH_WAKTU, Occupations.PEDAGANG, Occupations.PEGAWAI_SWASTA, Occupations.PETANI, Occupations.PETERNAK, Occupations.PNS, Occupations.POLRI, Occupations.TNI, Occupations.ALMARHUM] as const;
const SRegSourceEnum = [SRegSources.ALUMNI, SRegSources.BALIHO_SPANDUK, SRegSources.BROSUR, SRegSources.FACEBOOK, SRegSources.INSTAGRAM, SRegSources.KELUARGA_SANTRI, SRegSources.LAINNYA, SRegSources.TIKTOK, SRegSources.WEBSITE, SRegSources.WHATSAPP, SRegSources.YOUTUBE] as const;

// GUARDIAN SCHEMA
const CreateGuardianSchema = z.object({
    name: z.string(),
    nik: z.string(),
    gender: z.enum(GenderEnum),
    job: z.enum(OccupationsEnum),
    income_per_month: z.enum(ParentIncomeRangesEnum),
    education: z.enum(EducationEnum),
    phone_number: z.string(),
    phone_number_sec: z.string(),
    date_of_birth: z.string(),
    place_of_birth: z.string(),
    address: z.string(),
    province: z.string(),
    city: z.string(),
    district: z.string(),
    village: z.string(),
    postal_code: z.string(),
    email: z.string().email(),
    relationship: z.enum(GuardianStudentRelationshipEnum),
    relationship_title: z.string().optional().nullable(),
    is_guardian: z.boolean(),
});

const CreateGuardianStandAloneSchema = CreateGuardianSchema.extend({
    student_id: z.string()
});

type CreateGuardianSchema = z.infer<typeof CreateGuardianSchema>;
type CreateGuardianStandAloneSchema = z.infer<typeof CreateGuardianStandAloneSchema>;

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
    status: z.enum(StudentStatusEnum).optional(),
    register_status: z.string().optional(),
    gender: z.string().optional(),
    school_origin: z.string().optional(),
    province: z.string().optional(),
    city: z.string().optional(),
    district: z.string().optional(),
    village: z.string().optional(),
    registration_path: z.string().optional(),
    invoice_status: z.string().optional(),
    source_data: z.enum(StudentSourceDataEnum).optional()
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    ppdb_id: z.string(),
    ppdb_period_id: z.string(),
    nik: z.string(),
    no_kk: z.string(),
    name: z.string(),
    nisn: z.string(),
    phone_number: z.string().optional(),
    photo: z.string().nullable(),
    gender: z.enum(GenderEnum),
    date_of_birth: z.string(),
    place_of_birth: z.string(),
    address: z.string(),
    province: z.string(),
    city: z.string(),
    district: z.string(),
    village: z.string(),
    postal_code: z.string(),
    email: z.string().email().optional(),
    religion: z.enum(ReligionEnum),
    entry_year: z.string(),
    birth_order: z.number(),
    number_of_siblings: z.number(),
    sibling_student: z.array(z.object({
        name: z.string(),
        level: z.number(),
    })).optional().nullable(),
    school_id: z.string(),
    school_origin: z.string(),
    school_origin_npsn: z.string(),
    registration_path: z.string(),
    test_location: z.string(),
    source: z.enum(SRegSourceEnum).optional(),
    guardian_info: z.array(CreateGuardianSchema),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = ParamIdSchema;

type DeleteSchema = z.infer<typeof DeleteSchema>;

const ActivationSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    action: z.enum(['activate', 'deactivate'],)
});

type ActivationSchema = z.infer<typeof ActivationSchema>;

const UpdateSchema = z.object({
    name: z.string().optional(),
    nisn: z.string().optional(),
    phone_number: z.string().optional(),
    photo: z.string().nullable().optional(),
    gender: z.enum(GenderEnum).optional(),
    date_of_birth: z.string().optional(),
    place_of_birth: z.string().optional(),
    address: z.string().optional(),
    province: z.string().optional(),
    city: z.string().optional(),
    district: z.string().optional(),
    village: z.string().optional(),
    postal_code: z.string().optional(),
    email: z.string().email().optional(),
    religion: z.enum(ReligionEnum).optional(),
    entry_year: z.string().optional(),
    status: z.enum(StudentStatusEnum).optional(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

const RegistrationStatusUpdateSchema = z.object({
    register_status: z.enum(StudentRegistrationStatusEnum).optional(),
});

type RegistrationStatusUpdateSchema = z.infer<typeof RegistrationStatusUpdateSchema>;

const StudentClassAddSchema = z.object({
    class_id: z.string(),
    student_id: z.string(),
    type: StudentClassTypeEnum,
    created_by: z.string(),
});

type StudentClassAddSchema = z.infer<typeof StudentClassAddSchema>;

const StudentClassUpdateSchema = z.object({
    class_id: z.string(),
    type: z.enum(StudentClassUpdateTypeEnum),
    updated_by: z.string(),
});

type StudentClassUpdateSchema = z.infer<typeof StudentClassUpdateSchema>;

const StudentClassBulkUpdateSchema = z.object({
    type: z.enum(StudentClassUpdateTypeEnum),
    updated_by: z.string(),
});

type StudentClassBulkUpdateSchema = z.infer<typeof StudentClassBulkUpdateSchema>;

const GetStudentListByClassSchema = z.object({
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
    class_id: z.string(),
});

type GetStudentListByClassSchema = z.infer<typeof GetStudentListByClassSchema>;

const ByClassIdSchema = z.object({
    class_id: z.string(),
});

type ByClassIdSchema = z.infer<typeof ByClassIdSchema>;

const ByGradeAndProgramStudy = z.object({
    grade: z
        .string()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    program_study: z.string().nullable(),
});

type ByGradeAndProgramStudy = z.infer<typeof ByGradeAndProgramStudy>;

const StudentGroupBySchema = z.object({
    by: z.string().min(1, "Field 'by' is required"),
    province: z.string().optional()
})

type StudentGroupBySchema = z.infer<typeof StudentGroupBySchema>

const updateGuardianRegister = CreateGuardianSchema.extend({
    id: z.string()
})

type UpdateGuardianRegister = z.infer<typeof updateGuardianRegister>

const UpdateRegistrationSchema = z.object({
    ppdb_id: z.string(),
    nik: z.string(),
    no_kk: z.string(),
    name: z.string(),
    nisn: z.string(),
    phone_number: z.string().optional(),
    photo: z.string().nullable(),
    gender: z.enum(GenderEnum),
    date_of_birth: z.string(),
    place_of_birth: z.string(),
    address: z.string(),
    province: z.string(),
    city: z.string(),
    district: z.string(),
    village: z.string(),
    postal_code: z.string(),
    email: z.string().email().optional(),
    religion: z.enum(ReligionEnum),
    entry_year: z.string(),
    birth_order: z.number(),
    number_of_siblings: z.number(),
    sibling_student: z.array(z.object({
        name: z.string(),
        level: z.number(),
    })).optional().nullable(),
    school_id: z.string(),
    school_origin: z.string(),
    school_origin_npsn: z.string(),
    guardian_info: z.array(updateGuardianRegister),
    registration_path: z.string(),
    test_location: z.string(),
});

type UpdateRegistrationSchema = z.infer<typeof UpdateRegistrationSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    ActivationSchema,
    UpdateSchema,
    RegistrationStatusUpdateSchema,
    StudentClassAddSchema,
    StudentClassUpdateSchema,
    GetStudentListByClassSchema,
    StudentClassBulkUpdateSchema,
    CreateGuardianSchema,
    CreateGuardianStandAloneSchema,
    ByClassIdSchema,
    ByGradeAndProgramStudy,
    StudentGroupBySchema,
    UpdateRegistrationSchema,
    UpdateGuardianRegister,
}
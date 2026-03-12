import z from 'zod'
import { FindByIdSchema, GlobalGetListSchema } from './global.schema';
import { StudentExtracurricullarStatus } from '../generated/client';

const ExtracurricularStudentStatusEnum = z.nativeEnum(StudentExtracurricullarStatus)

const GetListSchema = GlobalGetListSchema;

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    name: z.string(),
    image: z.string(),
    description: z.string().nullable(),
    order: z.number(),
    school_id: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const ByIdSchema = FindByIdSchema;
type ByIdSchema = z.infer<typeof ByIdSchema>;

const UpdateSchema = z.object({
    name: z.string(),
    image: z.string(),
    description: z.string(),
    order: z.number(),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

const AddExtracurricularStudentSchema = z.object({
    student_id: z.array(z.string()),
    extracurricular_id: z.string(),
})

type AddExtracurricularStudentSchema = z.infer<typeof AddExtracurricularStudentSchema>;

const UpdateExtracurricularStudentSchema = z.object({
    join_date: z.string(),
    status: ExtracurricularStudentStatusEnum,
})

type UpdateExtracurricularStudentSchema = z.infer<typeof UpdateExtracurricularStudentSchema>;

export {
    GetListSchema,
    CreateSchema,
    UpdateSchema,
    ByIdSchema,
    AddExtracurricularStudentSchema,
    UpdateExtracurricularStudentSchema,
}
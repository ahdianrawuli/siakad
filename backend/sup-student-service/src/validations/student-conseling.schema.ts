import { z } from "zod";
import { ConselingCategory, ConselingStatus } from "../generated/client";
import { ParamIdSchema } from "./global.schema";

const StudentConselingCategoryEnum = z.nativeEnum(ConselingCategory)
const StudentConselingStatusEnum = z.nativeEnum(ConselingStatus)

const StudentConselingListSchema = z.object({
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
    status: StudentConselingStatusEnum.optional(),
})

type StudentConselingListSchema = z.infer<typeof StudentConselingListSchema>;

const CreateStudentConselingSchema = z.object({
    student_id: z.string().uuid(),
    category: StudentConselingCategoryEnum,
    date: z.string(),
    problem: z.string(),
})

type CreateStudentConselingSchema = z.infer<typeof CreateStudentConselingSchema>;

const DetailStudentConselingSchema = ParamIdSchema;

type DetailStudentConselingSchema = z.infer<typeof DetailStudentConselingSchema>;

const UpdateStudentConselingSchema = z.object({
    category: StudentConselingCategoryEnum,
    date: z.string(),
    problem: z.string(),
})

type UpdateStudentConselingSchema = z.infer<typeof UpdateStudentConselingSchema>;

const ApprovalStudentConselingSchema = z.object({
    status: z.enum(['REJECT', 'APPROVE']),
    reason: z.string().nullable(),
})

type ApprovalStudentConselingSchema = z.infer<typeof ApprovalStudentConselingSchema>;

const DeleteStudentConselingSchema = ParamIdSchema;

type DeleteStudentConselingSchema = z.infer<typeof DeleteStudentConselingSchema>;

const ResultStudentConselingSchema = z.object({
    conselor_id: z.string().uuid(),
    notes: z.string().nullable(),
    action_plan: z.string().nullable(),
})

type ResultStudentConselingSchema = z.infer<typeof ResultStudentConselingSchema>;

export {
    StudentConselingListSchema,
    CreateStudentConselingSchema,
    DetailStudentConselingSchema,
    UpdateStudentConselingSchema,
    DeleteStudentConselingSchema,
    ApprovalStudentConselingSchema,
    ResultStudentConselingSchema,
}
import { z } from "zod";
import { StudentAchievementCategory, StudentAchievementLevel, StudentAchievementStatus } from "../generated/client";
import { ParamIdSchema, ParamIdToNumberSchema } from "./global.schema";
import { optional } from "zod/v4";

const AchievementCategoryEnum = z.nativeEnum(StudentAchievementCategory)
const AchievementLevelEnum = z.nativeEnum(StudentAchievementLevel)
const AchievementStatusEnum = z.nativeEnum(StudentAchievementStatus)

const StudentAchievementListSchema = z.object({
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
    student_id: z.string().optional(),
})

type StudentAchievementListSchema = z.infer<typeof StudentAchievementListSchema>;

const CreateStudentAchievementSchema = z.object({
    student_id: z.string(),
    title: z.string(),
    date: z.string().nullable(),
    category: AchievementCategoryEnum,
    field: z.string().nullable(),
    level: AchievementLevelEnum,
    rank: z.string().nullable(),
    organizer: z.string().nullable(),
    description: z.string().nullable(),
    evidence: z.string().nullable(),
})

type CreateStudentAchievementSchema = z.infer<typeof CreateStudentAchievementSchema>;

const DetailStudentAchievementSchema = ParamIdSchema;

type DetailStudentAchievementSchema = z.infer<typeof DetailStudentAchievementSchema>;

const UpdateStudentAchievementSchema = z.object({
    title: z.string(),
    date: z.string().nullable(),
    category: AchievementCategoryEnum,
    field: z.string().nullable(),
    level: AchievementLevelEnum,
    rank: z.string().nullable(),
    organizer: z.string().nullable(),
    description: z.string().nullable(),
    evidence: z.string().nullable(),
})

type UpdateStudentAchievementSchema = z.infer<typeof UpdateStudentAchievementSchema>;

const VerifyStudentAchievementSchema = z.object({
    status: AchievementStatusEnum
})

type VerifyStudentAchievementSchema = z.infer<typeof VerifyStudentAchievementSchema>;

const DeleteStudentAchievementSchema = ParamIdSchema;

type DeleteStudentAchievementSchema = z.infer<typeof DeleteStudentAchievementSchema>;

export {
    StudentAchievementListSchema,
    CreateStudentAchievementSchema,
    DetailStudentAchievementSchema,
    UpdateStudentAchievementSchema,
    DeleteStudentAchievementSchema,
    VerifyStudentAchievementSchema,
}
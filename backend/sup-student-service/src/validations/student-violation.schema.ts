import { z } from "zod";
import { ViolationCategory } from "../generated/client";
import { ParamIdSchema, ParamIdToNumberSchema } from "./global.schema";

const ViolationCategoryEnum = z.nativeEnum(ViolationCategory)

const ViolationListSchema = z.object({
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
})

type ViolationListSchema = z.infer<typeof ViolationListSchema>;

const CreateViolationSchema = z.object({
    code: z.string(),
    category: ViolationCategoryEnum,
    description: z.string(),
    point: z.number(),
    recommend_sanction: z.string().optional(),
})

type CreateViolationSchema = z.infer<typeof CreateViolationSchema>;

const DetailViolationSchema = ParamIdSchema;

type DetailViolationSchema = z.infer<typeof DetailViolationSchema>;

const UpdateViolationSchema = z.object({
    code: z.string(),
    category: ViolationCategoryEnum,
    description: z.string(),
    point: z.number(),
    recommend_sanction: z.string().optional(),
})

type UpdateViolationSchema = z.infer<typeof UpdateViolationSchema>;

const DeleteViolationSchema = ParamIdSchema;

type DeleteViolationSchema = z.infer<typeof DeleteViolationSchema>;


// STUDENT VIOLATION
const StudentViolationListSchema = z.object({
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
})

type StudentViolationListSchema = z.infer<typeof StudentViolationListSchema>;

const CreateStudentViolationSchema = z.object({
    student_id: z.string(),
    violation_id: z.string(),
    commited_at: z.string(),
    sanction: z.string(),
    sanction_effective_date: z.string().optional().nullable(),
    sanction_end_date: z.string().optional().nullable(),
})

// ALL STUDENT VIOLATION LISTS
const StudentListsViolationSchema = z.object({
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
    student_name: z.string().optional(),
    violation_code: z.string().optional(),
    violation_category: z.string().optional(),
})

type StudentListsViolationSchema = z.infer<typeof StudentListsViolationSchema>;

type CreateStudentViolationSchema = z.infer<typeof CreateStudentViolationSchema>;

const DetailStudentViolationSchema = ParamIdToNumberSchema;

type DetailStudentViolationSchema = z.infer<typeof DetailStudentViolationSchema>;

const UpdateStudentViolationSchema = z.object({
    student_id: z.string(),
    violation_id: z.string(),
    commited_at: z.string(),
    sanction: z.string(),
    sanction_effective_date: z.string().optional().nullable(),
    sanction_end_date: z.string().optional().nullable(),
})

type UpdateStudentViolationSchema = z.infer<typeof UpdateStudentViolationSchema>;

const DeleteStudentViolationSchema = ParamIdToNumberSchema;

type DeleteStudentViolationSchema = z.infer<typeof DeleteStudentViolationSchema>;

export {
    ViolationListSchema,
    CreateViolationSchema,
    DetailViolationSchema,
    UpdateViolationSchema,
    DeleteViolationSchema,
    StudentViolationListSchema,
    StudentListsViolationSchema,
    CreateStudentViolationSchema,
    DetailStudentViolationSchema,
    UpdateStudentViolationSchema,
    DeleteStudentViolationSchema,
}
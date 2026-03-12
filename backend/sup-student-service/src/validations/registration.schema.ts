import { z } from "zod";
import { StudentStatus, StudentSourceData } from '../generated/client';
const StudentStatusEnum = [StudentStatus.REGISTERED, StudentStatus.ACTIVE, StudentStatus.GRADUATED, StudentStatus.TRANSFERRED, StudentStatus.DROPPED] as const;
const StudentSourceDataEnum = [StudentSourceData.MANUAL, StudentSourceData.REGISTRATION] as const;
const DocumentValidateEnum = ["PENDING", "APPROVED", "REJECTED"] as const;
const RegistrationApprovalEnum = ["PENDING", "APPROVED", "REJECTED"] as const;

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
    source_data: z.enum(StudentSourceDataEnum).optional(),
    ppdb_period_id: z.string().optional(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const GuardianParentSchema = z.object({
    guardian_id: z.string(),
})

type GuardianParentSchema = z.infer<typeof GuardianParentSchema>

const SummarySchema = z.object({
    school_id: z.string(),
})

type SummarySchema = z.infer<typeof SummarySchema>

const UpdateStudentRegistrationSchema = z.object({
    validate_document: z.enum(DocumentValidateEnum).optional(),
    added_wa_group: z.boolean().optional(),
    document_reject_note: z.string().optional()
})

type UpdateStudentRegistrationSchema = z.infer<typeof UpdateStudentRegistrationSchema>

const UpdatePpdbInfoStudentRegistrationsSchema = z.object({
    ppdb_id: z.string(),
    ppdb_info: z.string(),
    admission_exam_info: z.string()
})

type UpdatePpdbInfoStudentRegistrationsSchema = z.infer<typeof UpdatePpdbInfoStudentRegistrationsSchema>

const RegistrationApprovalSchema = z.object({
    student_id: z.string(),
    status: z.enum(RegistrationApprovalEnum),
    decree: z.string(),
    notes: z.string(),
});

type RegistrationApprovalSchema = z.infer<typeof RegistrationApprovalSchema>

const RegistrationGroupBySchema = z.object({
    by: z.string().min(1, "Field 'by' is required"),
    province: z.string().optional()
})

type RegistrationGroupBySchema = z.infer<typeof RegistrationGroupBySchema>

export {
    GetListSchema,
    GuardianParentSchema,
    SummarySchema,
    UpdateStudentRegistrationSchema,
    UpdatePpdbInfoStudentRegistrationsSchema,
    RegistrationApprovalSchema,
    RegistrationGroupBySchema
}
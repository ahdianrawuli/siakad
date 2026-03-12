import { z } from "zod";
import { GuardianRelationshipType } from "../generated/client";

const GuardianRelationshipTypeEnum = z.nativeEnum(GuardianRelationshipType)

const ParentListSchema = z.object({
    schoolid: z.string(),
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
    classid: z.string().optional(),
    relation: z.string().optional().nullable(),
    education: z.string().optional(),
    job: z.string().optional()
})

type ParentListSchema = z.infer<typeof ParentListSchema>

const ParentGroupBySchema = z.object({
    by: z.string().min(1, "Field 'by' is required"),
})
type ParentGroupBySchema = z.infer<typeof ParentGroupBySchema>

export {
    ParentListSchema,
    ParentGroupBySchema,
}
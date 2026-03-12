import z, { number } from 'zod'
import { DocumentType } from '../generated/client'

const DocumentTypeEnum = [DocumentType.KK, DocumentType.KTP, DocumentType.NISN, DocumentType.RAPOR, DocumentType.TAHFIDZ_SERTIFIKAT, DocumentType.PARABEK] as const;

const DocumentListsSchema = z.object({
    student_id: z.string()
})

type DocumentListsSchema = z.infer<typeof DocumentListsSchema>

const DocumentDetailSchema = z.object({
    student_id: z.string(),
    type: z.enum(DocumentTypeEnum)
})

type DocumentDetailSchema = z.infer<typeof DocumentDetailSchema>

const CreateDocumentSchema = z.object({
    school_id: z.string(),
    student_id: z.string(),
    type: z.enum(DocumentTypeEnum),
    url: z.string(),
})

type CreateDocumentSchema = z.infer<typeof CreateDocumentSchema>

export {
    DocumentListsSchema,
    DocumentDetailSchema,
    CreateDocumentSchema
}
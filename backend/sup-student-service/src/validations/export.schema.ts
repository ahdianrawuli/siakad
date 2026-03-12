import { z } from "zod";

const ExportSchema = z.object({
    school_id: z.string()
})

type ExportSchema = z.infer<typeof ExportSchema>

export {
    ExportSchema
}
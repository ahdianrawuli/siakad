import z from 'zod'

const configListsSchema = z.object({
    code: z.string().optional()
})
type configListsSchema = z.infer<typeof configListsSchema>

const configCreateSchema = z.object({
    code: z.string(),
    value: z.string()
})
type configCreateSchema = z.infer<typeof configCreateSchema>

export {
    configListsSchema,
    configCreateSchema
}
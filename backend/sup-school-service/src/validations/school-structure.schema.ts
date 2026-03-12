import z from 'zod'

const PositionSchema = z.object({
    nip: z.string(),
    title: z.string(),
    description: z.string().optional().nullable(),
})
type SchoolStructureInput = {
    title: string
    nip: string
    description?: string
    children?: SchoolStructureInput[]
}

// Step 2: Create the Zod schema with that type
const schoolStructureInputSchema: z.ZodType<SchoolStructureInput> = z.lazy(() =>
    z.object({
        title: z.string(),
        nip: z.string(),
        description: z.string().optional(),
        children: z.array(schoolStructureInputSchema).optional(),
    })
)

// Step 3: Create array version for payload
export const schoolStructureInputArraySchema = z.array(schoolStructureInputSchema)
type CreateSchema = z.infer<typeof schoolStructureInputArraySchema>;

const UpdateSchema = z.object({
    data: z.array(z.object({
        nip: z.string(),
        title: z.string(),
        description: z.string().optional().nullable(),
    }))
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

export {
    CreateSchema,
    UpdateSchema,
    SchoolStructureInput,
}
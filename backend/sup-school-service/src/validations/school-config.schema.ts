import z from 'zod'

const findSchoolConfigByCodeSchema = z.object({
    code: z.string()
})

type findSchoolConfigByCodeSchema = z.infer<typeof findSchoolConfigByCodeSchema>;

export {
    findSchoolConfigByCodeSchema
}
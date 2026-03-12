import z from 'zod'

const SchoolIdFcmTokenSchema = z.object({
    school_id: z.string()
})

type SchoolIdFcmTokenSchema = z.infer<typeof SchoolIdFcmTokenSchema>

export {
    SchoolIdFcmTokenSchema
}
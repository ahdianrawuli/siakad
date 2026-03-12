import { z } from "zod";

const ParamIdToNumberSchema = z.object({
    id: z
        .string()
        .transform((val) => (parseInt(val, 10))),
})

const ParamIdSchema = z.object({
    id: z
        .string()
})

const BySchoolIdSchema = z.object({
    school_id: z.string(),
});


export {
    ParamIdSchema,
    ParamIdToNumberSchema,
    BySchoolIdSchema
}
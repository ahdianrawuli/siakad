import z from 'zod'

const SendWaSchema = z.object({
    type: z.string(),
    receiver: z.string(),
    message: z.string(),
});

type SendWaSchema = z.infer<typeof SendWaSchema>;

export {
    SendWaSchema,
}
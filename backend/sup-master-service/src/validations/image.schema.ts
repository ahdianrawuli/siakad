import { z } from "zod";

const UploadImageSchema = z.object({
    type: z.string().min(1),
    image: z
        .string().min(1)
        .refine((val) => val.startsWith("data:image/"), {
            message: "Invalid base64 encoded image",
        }),
})

type UploadImageSchema = z.infer<typeof UploadImageSchema>

const UploadImageMultipleSchema = z.object({
  images: z
    .array(UploadImageSchema)
    .nonempty({ message: "images tidak boleh kosong" }),
});

type UploadImageMultipleSchema = z.infer<typeof UploadImageMultipleSchema>

const UploadPdfSchema = z.object({
    type: z.string().min(1),
    file: z.string().regex(/^data:application\/pdf;base64,/, "File must be base64 PDF"),
});

type UploadPdfSchema = z.infer<typeof UploadPdfSchema>

const UploadPdfMultipleSchema = z.object({
    files: z.array(
        z.object({
            type: z.string().min(1),
            file: z.string().regex(/^data:application\/pdf;base64,/, "File must be base64 PDF"),
        })
    ),
});

type UploadPdfMultipleSchema = z.infer<typeof UploadPdfMultipleSchema>

export {
    UploadImageSchema,
    UploadImageMultipleSchema,
    UploadPdfSchema,
    UploadPdfMultipleSchema
};

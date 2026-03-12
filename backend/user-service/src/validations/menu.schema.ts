import z from 'zod'

const GetListSchema = z.object({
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
    status: z.string().optional(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    parent_id: z.number().nullable(),
    title: z.string(),
    order: z.number().nullable(),
});


type CreateSchema = z.infer<typeof CreateSchema>;

const GetMenuPermissionsListsSchema = z.object({
    role_id: z.string()
})

type GetMenuPermissionsListsSchema = z.infer<typeof GetMenuPermissionsListsSchema>;

const DeleteSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
})


type DeleteSchema = z.infer<typeof DeleteSchema>;

export {
    GetListSchema,
    CreateSchema,
    GetMenuPermissionsListsSchema,
    DeleteSchema,
}
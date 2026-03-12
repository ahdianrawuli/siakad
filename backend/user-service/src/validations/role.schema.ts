import z from 'zod'

const PermissionActionEnum = ['CREATE', 'UPDATE', 'READ', 'DELETE', 'APPROVE', 'ACTIVATION'] as const;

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
    name: z.string(),
    school_id: z.string().optional().nullable(),
});

type CreateSchema = z.infer<typeof CreateSchema>;

const DeleteSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
})

type DeleteSchema = z.infer<typeof DeleteSchema>;

const ActivationSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    action: z.enum(['activate', 'deactivate'],)
});

type ActivationSchema = z.infer<typeof ActivationSchema>;

const UpdateSchema = z.object({
    name: z.string().optional(),
    status: z
        .enum(["ACTIVE", "NOT ACTIVE"])
        .optional()
        .transform((val) => {
            if (val === "ACTIVE") return 1;
            if (val === "NOT ACTIVE") return 0;
            return undefined;
        }),
});

type UpdateSchema = z.infer<typeof UpdateSchema>;

const SetPermissionSchema = z.object({
    permission: z.array(
        z.object({
            menu_id: z.number(),
            action: z.array(z.enum(PermissionActionEnum)),
        })
    )
});

type SetPermissionSchema = z.infer<typeof SetPermissionSchema>;

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    ActivationSchema,
    UpdateSchema,
    SetPermissionSchema,
}
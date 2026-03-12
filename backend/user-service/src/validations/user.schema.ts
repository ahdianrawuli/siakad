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
    entity: z.string().optional(),
});

type GetListSchema = z.infer<typeof GetListSchema>;

const CreateSchema = z.object({
    email: z.string().email(),
    phone_number: z.string().min(10),
    name: z.string().max(50),
    entity: z.enum(['SISWA', 'ORANG_TUA', 'GURU', 'STAFF']),
    entity_id: z.string().uuid(),
    role_id: z.number().positive().optional().nullable(),
    school_id: z.string(),
});

type CreateSchema = z.infer<typeof CreateSchema>

const DeleteSchema = z.object({
    id: z
        .string()
        .optional()
        .transform((val) => (val ? parseInt(val, 10) : undefined)),
    entity_id: z.string().optional()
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

export const UpdateSchema = z.object({
    email: z.string().email(),
    username: z.string().email(),
    phone_number: z.string().min(10).max(13).startsWith('628'),
    name: z.string().max(50),
    role_id: z.number().positive(),
    profile_picture: z.string(),
    status: z.number(),
}).partial();

type UpdateInputSchema = z.infer<typeof UpdateSchema>;
type UpdateSchemaType = z.infer<typeof UpdateSchema>;

const SetPermissionSchema = z.object({
    permission: z.array(
        z.object({
            menu_id: z.number(),
            action: z.enum(PermissionActionEnum),
        })
    )
});

type SetPermissionSchema = z.infer<typeof SetPermissionSchema>;

const GetUserPasswordSchema = z.object({
    student_id: z.string().uuid().optional(),
    entity_id: z.string().uuid().optional(),
    entity: z.enum(['SISWA', 'ORANG_TUA', 'GURU', 'STAFF']),
    school_id: z.string(),
})

type GetUserPasswordSchema = z.infer<typeof GetUserPasswordSchema>;

const UpdateUserPasswordSchema = z.object({
    old_password: z.string(),
    new_password: z.string()
        .min(8, { message: 'Password must be at least 8 characters long' })
        .regex(/^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]+$/, {
            message: 'Password must contain both letters and numbers',
        }),
    new_password_confirm: z.string(),
});

type UpdateUserPasswordSchema = z.infer<typeof UpdateUserPasswordSchema>

export {
    GetListSchema,
    CreateSchema,
    DeleteSchema,
    ActivationSchema,
    UpdateSchemaType,
    SetPermissionSchema,
    UpdateInputSchema,
    GetUserPasswordSchema,
    UpdateUserPasswordSchema,
}